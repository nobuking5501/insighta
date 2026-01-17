import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInAnonymously, User } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  orderBy,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import { SurveyAnswer, SurveyResponse, DiagnosisResult } from '@/types';

// Firebase設定（環境変数から読み込み）
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Firebaseアプリ初期化
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);

// 匿名認証
export async function signInAnonymousUser(): Promise<User> {
  const userCredential = await signInAnonymously(auth);
  return userCredential.user;
}

// 回答を保存
export async function saveSurveyResponse(
  userId: string,
  answers: SurveyAnswer[],
  totalScore: number,
  categoryScores: any
): Promise<string> {
  const responseId = `response_${Date.now()}`;
  const responseRef = doc(db, 'surveyResponses', responseId);

  await setDoc(responseRef, {
    id: responseId,
    userId,
    answers,
    totalScore,
    categoryScores,
    createdAt: Timestamp.now(),
  });

  return responseId;
}

// 診断結果を保存
export async function saveDiagnosisResult(result: DiagnosisResult): Promise<void> {
  const resultRef = doc(db, 'diagnosisResults', result.id);

  await setDoc(resultRef, {
    ...result,
    createdAt: Timestamp.fromDate(result.createdAt),
  });
}

// 診断結果を取得
export async function getDiagnosisResult(id: string): Promise<DiagnosisResult | null> {
  const resultRef = doc(db, 'diagnosisResults', id);
  const resultSnap = await getDoc(resultRef);

  if (!resultSnap.exists()) {
    return null;
  }

  const data = resultSnap.data();
  return {
    ...data,
    createdAt: data.createdAt.toDate(),
  } as DiagnosisResult;
}

// ユーザーの診断履歴を取得
export async function getUserDiagnosisHistory(userId: string): Promise<DiagnosisResult[]> {
  const q = query(
    collection(db, 'surveyResponses'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );

  const querySnapshot = await getDocs(q);
  const results: DiagnosisResult[] = [];

  for (const docSnap of querySnapshot.docs) {
    const data = docSnap.data();
    const result = await getDiagnosisResult(data.id);
    if (result) {
      results.push(result);
    }
  }

  return results;
}

// 問い合わせを保存
export async function saveContactForm(
  userId: string,
  resultId: string,
  message: string,
  email?: string
): Promise<void> {
  const contactId = `contact_${Date.now()}`;
  const contactRef = doc(db, 'contacts', contactId);

  await setDoc(contactRef, {
    id: contactId,
    userId,
    resultId,
    message,
    email,
    createdAt: Timestamp.now(),
    status: 'new',
  });
}
