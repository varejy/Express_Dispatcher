export interface SettingsTabProps {
	methods: (methods: CommunicationMethods) => void;
	onHasChanges: (hasChanges: boolean) => void;
}

export interface CommunicationMethods {
	save: () => void;
	cancel: () => void;
	resetDefaults: () => void;
}
