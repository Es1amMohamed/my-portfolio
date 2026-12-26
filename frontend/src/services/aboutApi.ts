export interface EngineeringPrinciple {
  icon: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  icon: string;
  title: string;
  skills: string[];
}

export interface AboutSectionData {
  heading: string;
  summaryPrimary: string;
  summarySecondary: string;
  principles: EngineeringPrinciple[];
  skillGroups: SkillGroup[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export async function getAbout(): Promise<AboutSectionData | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch('/api/about', {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const json: ApiResponse<AboutSectionData> = await response.json();

    if (!json.success) {
      throw new Error('API response indicates failure');
    }

    return json.data;
  } catch (error) {
    console.error('Failed to fetch about section:', error);
    return null;
  }
}
