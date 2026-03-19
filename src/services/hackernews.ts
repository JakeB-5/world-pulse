import type { HackerNewsStory } from '../types';

const HN_BASE = 'https://hacker-news.firebaseio.com/v0';

interface HNItem {
  id: number;
  title: string;
  score: number;
  by: string;
  url: string;
  descendants: number;
  type: string;
}

async function fetchStory(id: number): Promise<HackerNewsStory | null> {
  try {
    const response = await fetch(`${HN_BASE}/item/${id}.json`);
    if (!response.ok) {
      throw new Error(`HN item API error for id ${id}: ${response.status}`);
    }
    const item: HNItem = await response.json();
    return {
      id: item.id,
      title: item.title ?? '',
      score: item.score ?? 0,
      by: item.by ?? '',
      url: item.url ?? '',
      descendants: item.descendants ?? 0,
      type: item.type ?? 'story',
    };
  } catch (error) {
    console.warn(`Failed to fetch HN story ${id}:`, error);
    return null;
  }
}

export async function fetchTopStories(count = 20): Promise<HackerNewsStory[]> {
  try {
    const response = await fetch(`${HN_BASE}/topstories.json`);
    if (!response.ok) {
      throw new Error(`HN top stories API error: ${response.status}`);
    }
    const ids: number[] = await response.json();
    const topIds = ids.slice(0, count);
    const results = await Promise.all(topIds.map(fetchStory));
    return results.filter((s): s is HackerNewsStory => s !== null);
  } catch (error) {
    console.warn('Failed to fetch HN top stories:', error);
    return [];
  }
}
