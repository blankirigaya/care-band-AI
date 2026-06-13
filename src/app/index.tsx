import React, {useEffect} from 'react';
import {BottomTabShell} from '@/navigation/BottomTabShell';
import {LaunchScreen} from '@/features/LaunchScreen';
import {RoleSelectionScreen} from '@/features/RoleSelectionScreen';
import {useCaregiverElderStore} from '@/store/caregiverElderStore';
import {useCompanionStore} from '@/store/companionStore';
import {useRoleStore} from '@/store/roleStore';
import {useWellnessStore} from '@/store/wellnessStore';
import {startRealtimeService} from '@/services/realtimeService';
import {startWatchBridgeService} from '@/services/watchBridgeService';

export default function RootRoute() {
  const {role, hasSeenLaunch, completeLaunch, setRole} = useRoleStore();
  const refreshFromBackend = useWellnessStore((state) => state.refreshFromBackend);
  const loadCompanionFromBackend = useCompanionStore((state) => state.loadFromBackend);
  const selectedElder = useCaregiverElderStore((state) => state.selectedElder);
  const loadLinkedElders = useCaregiverElderStore((state) => state.loadLinkedElders);

  useEffect(() => {
    if (role !== 'caregiver') return;
    void loadLinkedElders();
  }, [loadLinkedElders, role]);

  useEffect(() => {
    if (!role) return;
    if (role === 'caregiver' && !selectedElder) return;
    const elderId = role === 'caregiver' ? selectedElder?.id : undefined;
    void refreshFromBackend(role, elderId);
    void loadCompanionFromBackend(role, elderId);
  }, [loadCompanionFromBackend, refreshFromBackend, role, selectedElder]);

  useEffect(() => {
    return startWatchBridgeService(role ?? 'elder');
  }, [role]);

  useEffect(() => {
    if (role !== 'caregiver') return;
    return startRealtimeService(role, selectedElder?.id);
  }, [role, selectedElder?.id]);

  if (!hasSeenLaunch) {
    return <LaunchScreen onDone={completeLaunch} />;
  }

  if (role == null) {
    return <RoleSelectionScreen onSelectRole={setRole} />;
  }

  return <BottomTabShell role={role} />;
}
