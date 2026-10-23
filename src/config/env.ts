const configuredFeedbackUrl = process.env.EXPO_PUBLIC_FEEDBACK_URL?.trim() ?? '';

export const feedbackUrl = /^(https:\/\/|mailto:)/i.test(configuredFeedbackUrl)
  ? configuredFeedbackUrl
  : null;

export const supabaseConfig = {
  url: process.env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '',
  anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '',
};
