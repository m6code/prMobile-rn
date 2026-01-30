import {getValueFromStorage} from "@/lib/FileStorage";

const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = await getValueFromStorage('accessToken');
  const workspace = await getValueFromStorage('workspace');

  const defaultHeaders: Record<string, string> = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  };

  if(token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  let url = `${process.env.EXPO_PUBLIC_BASE_URL_LOCAL}`;
  if (workspace) {
    url += `/${workspace}`;
  }
  url += `${endpoint}`;

  // --- LOGGING THE REQUEST ---
  console.log(">> REQUEST URL:", url);
  console.log(">> REQUEST HEADERS:", options.headers);
  console.log(">> REQUEST BODY:", options.body);

  return fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });


};

export default apiRequest;
