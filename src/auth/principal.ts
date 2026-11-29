export interface Principal {
	id: string;
	type: 'user' | 'service' | 'system' | 'bot';
	login: string;
	name: string;
	created_at: Date;
	deactivated_at?: Date;
}
