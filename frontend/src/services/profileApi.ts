export interface Profile {
  name: string;
  roleSuffix: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  availabilityDesktop: string;
  availabilityMobile: string;
  heroTitle: string;
  heroSubtitle: string;
  coreFocus: string;
}

export interface ApiResponse<Profile> {
  success: boolean;
  data: Profile;
}

export async function getProfile(): Promise<Profile | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch('/api/profile', {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const json: ApiResponse<Profile> = await response.json();
    
    if (!json.success) {
      throw new Error('API response indicates failure');
    }

    return json.data;
  } catch (error) {
    console.error('Failed to fetch profile:', error);
    return null;
  }
}