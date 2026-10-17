export interface ConsultationRecord {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  message: string;
  status: 'PENDING' | 'CONTACTED' | 'IN_PROGRESS' | 'COMPLETED' | string;
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationInput {
  fullName: string;
  email: string;
  phoneNumber: string;
  message: string;
}

export interface ConsultationResponse {
  message: string;
  consultation: ConsultationRecord;
}
