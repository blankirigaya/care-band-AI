import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {WATCH_EVENT_TYPES} from '../constants/watchEventConstants';
import {useWatchEvents} from '../hooks/useWatchEvents';

export function WatchEventsScreen() {
  const events = useWatchEvents();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Watch Events</Text>
        <Text style={styles.subheaderText}>Swasthya Setu communication layer</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {events.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Waiting for watch events</Text>
            <Text style={styles.emptyBody}>
              Tap a button on the Wear OS emulator to receive data here.
            </Text>
          </View>
        ) : (
          events.map((event, index) => (
            <WatchEventCard key={`${event.type}-${event.timestamp}-${index}`} event={event} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function WatchEventCard({event}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{cardTitleForType(event.type)}</Text>
      <Text style={styles.field}>Type: {event.type}</Text>
      {event.type === WATCH_EVENT_TYPES.HEALTH ? (
        <>
          <Text style={styles.field}>Heart Rate: {event.heartRate}</Text>
          <Text style={styles.field}>Steps: {event.steps}</Text>
        </>
      ) : null}
      {event.type === WATCH_EVENT_TYPES.SOS ? (
        <Text style={styles.field}>Message: {event.message}</Text>
      ) : null}
      {event.type === WATCH_EVENT_TYPES.VOICE ? (
        <Text style={styles.field}>Transcript: {event.transcript}</Text>
      ) : null}
      <Text style={styles.timestamp}>Timestamp: {event.timestamp}</Text>
    </View>
  );
}

function cardTitleForType(type) {
  switch (type) {
    case WATCH_EVENT_TYPES.HEALTH:
      return 'Health Event Card';
    case WATCH_EVENT_TYPES.SOS:
      return 'SOS Event Card';
    case WATCH_EVENT_TYPES.VOICE:
      return 'Voice Event Card';
    default:
      return 'Watch Event Card';
  }
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#071311',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
  },
  headerText: {
    color: '#F5FFFB',
    fontSize: 30,
    fontWeight: '800',
  },
  subheaderText: {
    color: '#C2D8D0',
    fontSize: 15,
    marginTop: 6,
  },
  content: {
    padding: 18,
    gap: 14,
  },
  emptyCard: {
    backgroundColor: '#1B2B28',
    borderColor: '#3C5550',
    borderRadius: 18,
    borderWidth: 1,
    padding: 22,
  },
  emptyTitle: {
    color: '#8FF3D2',
    fontSize: 20,
    fontWeight: '800',
  },
  emptyBody: {
    color: '#C2D8D0',
    fontSize: 16,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#1B2B28',
    borderColor: '#5BD9B0',
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
  },
  cardTitle: {
    color: '#8FF3D2',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 10,
  },
  field: {
    color: '#F5FFFB',
    fontSize: 17,
    lineHeight: 25,
  },
  timestamp: {
    color: '#C2D8D0',
    fontSize: 14,
    marginTop: 12,
  },
});
