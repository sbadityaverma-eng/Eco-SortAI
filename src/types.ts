export interface WasteScan {
  id: string;
  userId: string;
  imageUrl: string;
  timestamp: any; // Firestore Timestamp
  classification: {
    predictedClass: string;
    confidence: number;
    description: string;
  };
  environmentalImpact: {
    soil: string;
    water: string;
    air: string;
    decompositionTime: string;
    threatLevel: "Low" | "Medium" | "High" | "Critical";
  };
  healthRisks: string;
  disposalGuidance: {
    disposal: string[];
    recycling: string[];
  };
}

export interface UserProfile {
  uid: string;
  displayName?: string;
  email?: string;
  ecoScore: number;
  itemsScanned: number;
  joinedAt: any;
}
