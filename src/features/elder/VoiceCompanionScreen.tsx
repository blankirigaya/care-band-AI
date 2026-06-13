import React, {useCallback, useMemo} from 'react';
import {PermissionsAndroid, Platform, Pressable, StyleSheet, View} from 'react-native';
import {ActivityIndicator, Button, Text, useTheme} from 'react-native-paper';
import {AppCard} from '@/components/AppCard';
import {CompanionMessage} from '@/components/CompanionMessage';
import {Screen} from '@/components/Screen';
import {useCompanionStore} from '@/store/companionStore';
import {useRoleStore} from '@/store/roleStore';
import {palette} from '@/theme/palette';

async function requestMicrophonePermission() {
  if (Platform.OS !== 'android') return true;

  const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO, {
    title: 'Microphone access',
    message: 'Swasthya Setu needs the microphone so Asha can listen to your voice.',
    buttonPositive: 'Allow',
    buttonNegative: 'Not now',
  });

  return result === PermissionsAndroid.RESULTS.GRANTED;
}

export function VoiceCompanionScreen() {
  const theme = useTheme();
  const role = useRoleStore((state) => state.role ?? 'elder');
  const {
    messages,
    startRecording,
    sendVoiceMessage,
    playResponse,
    stopResponse,
    backendStatus,
    backendMessage,
    voiceStatus,
    isRecording,
    isLoading,
    isPlaying,
    lastCheckIn,
    latestWatchTranscript,
    latestWatchResponse,
    latestWatchTimestamp,
  } = useCompanionStore();

  const latestAudioUrl = useMemo(
    () => [...messages].reverse().find((message) => message.type === 'ai' && message.audioUrl)?.audioUrl ?? null,
    [messages],
  );

  const handleVoicePress = useCallback(async () => {
    if (isRecording) {
      await sendVoiceMessage(role);
      return;
    }

    const allowed = await requestMicrophonePermission();
    if (!allowed) return;

    await startRecording();
  }, [isRecording, role, sendVoiceMessage, startRecording]);

  const statusColor =
    backendStatus === 'connected' ? palette.teal : backendStatus === 'error' ? palette.rose : theme.colors.onSurfaceVariant;
  const orbColor = isRecording ? palette.rose : isPlaying ? palette.blue : palette.teal;
  const voiceTitle = isRecording
    ? 'Listening'
    : isLoading
      ? 'Asha is thinking'
      : isPlaying
        ? 'Asha is speaking'
        : 'Talk with Asha';
  const voiceHint = isRecording
    ? 'Speak naturally. Tap again to send your voice.'
    : isLoading
      ? 'Transcribing, remembering, and preparing Asha response.'
      : isPlaying
        ? 'Playing the cloned Coqui voice response.'
        : 'Tap once to start. Tap again when you finish speaking.';

  return (
    <Screen title="Asha Voice" subtitle="Your calm elder-care companion">
      <AppCard style={[styles.heroCard, {backgroundColor: theme.colors.surfaceVariant}]}>
        <View style={styles.heroTop}>
          <View style={[styles.avatar, {backgroundColor: palette.mintSoft}]}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={styles.heroCopy}>
            <Text variant="headlineSmall" style={[styles.heroTitle, {color: theme.colors.onSurface}]}>
              Good Morning, Mr. Sharma
            </Text>
            <Text variant="bodyLarge" style={{color: theme.colors.onSurfaceVariant}}>
              Asha is here to listen and respond in your cloned voice.
            </Text>
          </View>
        </View>
        <Text variant="labelLarge" style={[styles.status, {color: statusColor}]}>
          {backendMessage}
        </Text>
      </AppCard>

      {latestWatchTranscript ? (
        <AppCard style={[styles.watchTranscriptCard, {backgroundColor: theme.colors.surfaceVariant}]}>
          <View style={styles.watchHeader}>
            <View style={[styles.watchIcon, {backgroundColor: palette.mintSoft}]}>
              <Text style={styles.watchIconText}>⌚</Text>
            </View>
            <View style={styles.watchHeaderCopy}>
              <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
                Latest watch transcript
              </Text>
              <Text variant="bodyMedium" style={{color: theme.colors.onSurfaceVariant}}>
                {latestWatchTimestamp
                  ? new Date(latestWatchTimestamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
                  : 'Just now'}
              </Text>
            </View>
          </View>
          <View style={[styles.transcriptBox, {backgroundColor: theme.colors.surface}]}>
            <Text variant="labelLarge" style={{color: palette.teal}}>
              Elder said
            </Text>
            <Text variant="bodyLarge" style={[styles.watchTranscriptText, {color: theme.colors.onSurface}]}>
              “{latestWatchTranscript}”
            </Text>
          </View>
          {latestWatchResponse ? (
            <View style={[styles.transcriptBox, {backgroundColor: theme.colors.surface}]}>
              <Text variant="labelLarge" style={{color: palette.blue}}>
                Asha replied
              </Text>
              <Text variant="bodyLarge" style={[styles.watchTranscriptText, {color: theme.colors.onSurface}]}>
                “{latestWatchResponse}”
              </Text>
            </View>
          ) : null}
        </AppCard>
      ) : null}

      <AppCard style={styles.voiceCard}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isRecording ? 'Stop recording and send voice message' : 'Start talking to Asha'}
          disabled={isLoading}
          onPress={handleVoicePress}
          style={[styles.voiceOrb, {backgroundColor: orbColor, opacity: isLoading ? 0.72 : 1}]}>
          {isLoading ? (
            <ActivityIndicator color={palette.white} size={38} />
          ) : (
            <Text style={styles.micIcon}>{isRecording ? '■' : '🎤'}</Text>
          )}
        </Pressable>
        <Text variant="headlineMedium" style={[styles.voiceTitle, {color: theme.colors.onSurface}]}>
          {voiceTitle}
        </Text>
        <Text variant="bodyLarge" style={[styles.voiceHint, {color: theme.colors.onSurfaceVariant}]}>
          {voiceHint}
        </Text>
        {lastCheckIn ? (
          <View style={[styles.transcriptPill, {backgroundColor: theme.colors.surfaceVariant}]}>
            <Text variant="labelLarge" style={{color: theme.colors.onSurfaceVariant}}>
              Latest transcript
            </Text>
            <Text variant="bodyLarge" style={[styles.transcript, {color: theme.colors.onSurface}]}>
              {lastCheckIn}
            </Text>
          </View>
        ) : null}
      </AppCard>

      <View style={styles.audioControls}>
        <Button
          mode="contained"
          disabled={!latestAudioUrl || isLoading || isPlaying}
          onPress={() => latestAudioUrl && void playResponse(latestAudioUrl)}
          style={styles.audioButton}
          labelStyle={styles.audioButtonLabel}>
          Replay Asha
        </Button>
        <Button
          mode="outlined"
          disabled={!isPlaying}
          onPress={() => void stopResponse()}
          style={styles.audioButton}
          labelStyle={styles.audioButtonLabel}>
          Stop
        </Button>
      </View>

      <AppCard>
        <View style={styles.chatHeader}>
          <Text variant="titleLarge" style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            Conversation
          </Text>
          {isLoading ? <ActivityIndicator color={palette.teal} size={20} /> : null}
        </View>
        <View style={styles.messages}>
          {messages.map((message) => (
            <CompanionMessage key={message.id} message={message} />
          ))}
        </View>
      </AppCard>
    </Screen>
  );
}

export const ElderCompanionScreen = VoiceCompanionScreen;

const styles = StyleSheet.create({
  heroCard: {gap: 14},
  heroTop: {flexDirection: 'row', alignItems: 'center', gap: 14},
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {fontSize: 28, fontWeight: '900', color: palette.teal},
  heroCopy: {flex: 1, gap: 3},
  heroTitle: {fontWeight: '900', letterSpacing: 0},
  status: {fontWeight: '800'},
  watchTranscriptCard: {gap: 12},
  watchHeader: {flexDirection: 'row', alignItems: 'center', gap: 12},
  watchIcon: {
    width: 46,
    height: 46,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  watchIconText: {fontSize: 24},
  watchHeaderCopy: {flex: 1},
  transcriptBox: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 4,
  },
  watchTranscriptText: {fontWeight: '800', lineHeight: 24},
  voiceCard: {alignItems: 'center', gap: 14},
  voiceOrb: {
    width: 136,
    height: 136,
    borderRadius: 68,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0D6B5C',
    shadowOpacity: 0.24,
    shadowRadius: 22,
    shadowOffset: {width: 0, height: 12},
    elevation: 8,
  },
  micIcon: {fontSize: 44, color: palette.white, fontWeight: '900'},
  voiceTitle: {fontWeight: '900', letterSpacing: 0, textAlign: 'center'},
  voiceHint: {textAlign: 'center', lineHeight: 25},
  transcriptPill: {
    width: '100%',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4,
  },
  transcript: {fontWeight: '800', lineHeight: 24},
  audioControls: {flexDirection: 'row', gap: 12},
  audioButton: {flex: 1, borderRadius: 18},
  audioButtonLabel: {fontWeight: '900'},
  chatHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  sectionTitle: {fontWeight: '900', letterSpacing: 0},
  messages: {gap: 10},
});
