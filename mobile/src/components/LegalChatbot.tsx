import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, radius, space } from '@/theme';
import {
  DISCLAIMER,
  FALLBACK,
  GREETING,
  FaqTopic,
  MatchedQuestion,
  findQuestion,
  matchQuestion,
  relatedQuestions,
  topics,
} from '@/data/legalFaq';

const TYPING_MS = 550;

type Message = {
  id: number;
  from: 'bot' | 'user';
  text: string[];
  /** 'topics' shows the topic list; an array shows those question ids. */
  chips?: 'topics' | string[];
  lawyerCta?: boolean;
};

let nextId = 0;
const msg = (from: Message['from'], body: Omit<Message, 'id' | 'from'>): Message => ({ id: ++nextId, from, ...body });
const welcome = () => [msg('bot', { text: [GREETING], chips: 'topics' })];

/**
 * Full-screen chat that answers predefined questions about Sri Lankan law.
 * Runs on the device: answers come from data/legalFaq.ts, and typed questions are
 * matched to the closest predefined one by keyword.
 */
export function LegalChatbot({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { role } = useAuth();
  const [messages, setMessages] = useState<Message[]>(welcome);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const reply = (userText: string, bot: Omit<Message, 'id' | 'from'>) => {
    clearTimeout(timer.current);
    setMessages((m) => [...m, msg('user', { text: [userText] })]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, msg('bot', bot)]);
    }, TYPING_MS);
  };

  const answer = (q: MatchedQuestion, asked = q.q) =>
    reply(asked, { text: q.a, chips: relatedQuestions(q).map((r) => r.id), lawyerCta: q.topicId !== 'lawlink' });

  const openTopic = (t: FaqTopic) =>
    reply(t.label, {
      text: [`Here are common questions about ${t.label.toLowerCase()}. Tap one to see the answer.`],
      chips: t.questions.map((q) => q.id),
    });

  const send = () => {
    const text = input.trim();
    if (!text || typing) return;
    setInput('');
    const found = matchQuestion(text);
    if (found) answer(found, text);
    else reply(text, { text: [FALLBACK], chips: 'topics', lawyerCta: true });
  };

  const restart = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setMessages(welcome());
  };

  const talkToLawyer = () => {
    onClose();
    router.push(role === 'user' ? '/user/new-complaint' : '/register');
  };

  const last = messages[messages.length - 1];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + space.md }]}>
          <View style={styles.headerMark}>
            <MaterialCommunityIcons name="scale-balance" size={20} color={colors.gold} />
          </View>
          <View style={styles.flex}>
            <Text style={styles.headerTitle}>LawLink Assistant</Text>
            <View style={styles.row}>
              <View style={styles.online} />
              <Text style={styles.headerSub}>Instant answers on Sri Lankan law</Text>
            </View>
          </View>
          <Pressable onPress={restart} hitSlop={8} style={styles.headerBtn} accessibilityRole="button" accessibilityLabel="Start over">
            <Feather name="rotate-ccw" size={18} color="rgba(255,255,255,0.75)" />
          </Pressable>
          <Pressable onPress={onClose} hitSlop={8} style={styles.headerBtn} accessibilityRole="button" accessibilityLabel="Close assistant">
            <Feather name="x" size={22} color={colors.white} />
          </Pressable>
        </View>

        {/* Conversation */}
        <ScrollView
          ref={scrollRef}
          style={styles.chat}
          contentContainerStyle={styles.chatContent}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map((m) => {
            if (m.from === 'user') {
              return (
                <View key={m.id} style={styles.userRow}>
                  <Text style={styles.userBubble}>{m.text[0]}</Text>
                </View>
              );
            }
            return (
              <View key={m.id} style={styles.botRow}>
                <BotAvatar />
                <View style={styles.botCol}>
                  <View style={styles.botBubble}>
                    {m.text.map((p, i) => (
                      <Text key={i} style={styles.botText}>
                        {p}
                      </Text>
                    ))}
                    {m.lawyerCta && (
                      <Pressable onPress={talkToLawyer} style={styles.row} accessibilityRole="link">
                        <Text style={styles.cta}>Talk to a verified lawyer</Text>
                        <Feather name="arrow-right" size={14} color={colors.goldText} />
                      </Pressable>
                    )}
                  </View>

                  {m === last && m.chips && (
                    <View style={styles.chips}>
                      {m.chips === 'topics'
                        ? topics.map((t) => (
                            <Chip key={t.id} label={t.label} gold disabled={typing} onPress={() => openTopic(t)} />
                          ))
                        : m.chips.map((id) => {
                            const q = findQuestion(id);
                            return q ? <Chip key={id} label={q.q} disabled={typing} onPress={() => answer(q)} /> : null;
                          })}
                      {m.chips !== 'topics' && (
                        <Chip
                          label="Other topics"
                          plain
                          disabled={typing}
                          onPress={() => reply('Show other topics', { text: ['Sure. What would you like to know about?'], chips: 'topics' })}
                        />
                      )}
                    </View>
                  )}
                </View>
              </View>
            );
          })}

          {typing && (
            <View style={styles.botRow} accessibilityLabel="Assistant is typing">
              <BotAvatar />
              <View style={[styles.botBubble, styles.typing]}>
                <Text style={styles.typingDots}>• • •</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input */}
        <View style={[styles.inputBar, { paddingBottom: insets.bottom + space.sm }]}>
          <View style={styles.row}>
            <TextInput
              value={input}
              onChangeText={setInput}
              onSubmitEditing={send}
              placeholder="Type your legal question…"
              placeholderTextColor={colors.textDim}
              returnKeyType="send"
              maxLength={200}
              style={styles.input}
              accessibilityLabel="Type your legal question"
            />
            <Pressable
              onPress={send}
              disabled={!input.trim() || typing}
              style={[styles.sendBtn, (!input.trim() || typing) && { opacity: 0.35 }]}
              accessibilityRole="button"
              accessibilityLabel="Send"
            >
              <Feather name="send" size={18} color={colors.white} />
            </Pressable>
          </View>
          <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** Pill that opens the assistant; shown on the home (Get Started) screen. */
export function AskLegalButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Ask a legal question"
      style={({ pressed }) => [styles.askBtn, pressed && { opacity: 0.8 }]}
    >
      <Feather name="message-circle" size={16} color={colors.gold} />
      <Text style={styles.askText}>Ask a legal question</Text>
      <Feather name="chevron-right" size={16} color={colors.textMuted} />
    </Pressable>
  );
}

/** Card that opens the assistant; shown on the client dashboard. */
export function AskLegalCard({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Ask a legal question"
      style={({ pressed }) => [styles.askCard, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
    >
      <View style={styles.askCardIcon}>
        <Feather name="message-circle" size={18} color={colors.gold} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.askCardTitle}>Ask a legal question</Text>
        <Text style={styles.askCardSub}>Instant answers on family, land, employment and more</Text>
      </View>
      <Feather name="chevron-right" size={16} color={colors.textDim} />
    </Pressable>
  );
}

const BotAvatar = () => (
  <View style={styles.botAvatar}>
    <MaterialCommunityIcons name="scale-balance" size={14} color={colors.goldText} />
  </View>
);

const Chip = ({
  label,
  onPress,
  disabled,
  gold,
  plain,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  gold?: boolean;
  plain?: boolean;
}) => (
  <Pressable
    onPress={disabled ? undefined : onPress}
    accessibilityRole="button"
    accessibilityState={{ disabled: !!disabled }}
    style={({ pressed }) => [
      styles.chip,
      gold && styles.chipGold,
      plain && styles.chipPlain,
      disabled && { opacity: 0.5 },
      pressed && { opacity: 0.7 },
    ]}
  >
    <Text style={[styles.chipText, gold && { color: colors.goldText }, plain && styles.chipPlainText]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.xs },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.onWhite,
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
  },
  headerMark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#262626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontFamily: fonts.semibold, fontSize: 16, color: colors.white },
  headerSub: { fontFamily: fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  online: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#34D399' },
  headerBtn: { padding: space.xs },

  chat: { flex: 1, backgroundColor: colors.surface },
  chatContent: { padding: space.lg, gap: space.md },
  userRow: { alignItems: 'flex-end' },
  userBubble: {
    maxWidth: '82%',
    backgroundColor: colors.onWhite,
    color: colors.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.lg,
    borderBottomRightRadius: 4,
    overflow: 'hidden',
  },
  botRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  botCol: { flex: 1, gap: space.sm },
  botAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.goldLight,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  botBubble: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderTopLeftRadius: 4,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    gap: space.sm,
  },
  botText: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 21, color: colors.text },
  cta: { fontFamily: fonts.semibold, fontSize: 14, color: colors.goldText },
  typing: { paddingVertical: space.md },
  typingDots: { fontFamily: fonts.bold, fontSize: 14, letterSpacing: 2, color: colors.textDim },

  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },
  chipGold: { borderColor: colors.goldBorder, backgroundColor: colors.goldLight },
  chipPlain: { borderColor: 'transparent', backgroundColor: 'transparent' },
  chipText: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, color: colors.text },
  chipPlainText: { color: colors.textMuted, textDecorationLine: 'underline' },

  inputBar: {
    backgroundColor: colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingHorizontal: space.lg,
    paddingTop: space.md,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    marginRight: space.sm,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.onWhite,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disclaimer: { fontFamily: fonts.regular, fontSize: 11, lineHeight: 15, color: colors.textDim, marginTop: space.sm },

  askBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: space.sm,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: space.lg,
    paddingVertical: space.sm + 2,
    marginTop: space.xl,
  },
  askText: { fontFamily: fonts.medium, fontSize: 14, color: colors.text },
  askCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
    borderRadius: 14,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    marginTop: space.lg,
  },
  askCardIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  askCardTitle: { fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  askCardSub: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 17, color: colors.textMuted, marginTop: 2 },
});
