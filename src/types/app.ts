export const LEGAL_DISCLAIMER =
  "App sous juridiction ddhc 1789 tout droits réserve sans préjudice ucc 1-308 en utilisant cette application vous prenez vos propres responsabilités";

export interface CommentItem {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  creator: {
    handle: string;
    name: string;
    avatarColor: string;
    lightningAddress: string;
    directPayUrl: string;
  };
  stats: {
    likes: number;
    comments: number;
    shares: number;
    tipsTotalEur: number;
    watchCompletionRate: number;
  };
  createdAtTimestamp: number;
  tags: string[];
  commentsList: CommentItem[];
}
