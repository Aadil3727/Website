/**
 * AWS Lambda handler (Node.js 20+) for Abad Nursery & Farm live @abadnursery Instagram feed.
 * Keeps INSTAGRAM_ACCESS_TOKEN private on AWS — never exposed to the Angular frontend.
 *
 * Required Environment Variable:
 *   INSTAGRAM_ACCESS_TOKEN  - Long-lived Instagram Graph API access token
 *
 * Optional Environment Variable:
 *   ALLOWED_ORIGIN          - Your live Amplify URL (defaults to '*' for easy testing)
 */
const MEDIA_FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';

function buildHeaders(origin) {
  return {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=900',
  };
}

export async function handler(event) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  const headers = buildHeaders(allowedOrigin);
  const method = event?.requestContext?.http?.method || event?.httpMethod || 'GET';

  if (method === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!accessToken) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Missing INSTAGRAM_ACCESS_TOKEN environment variable.',
      }),
    };
  }

  try {
    const url =
      `https://graph.instagram.com/me/media?fields=${MEDIA_FIELDS}` +
      `&limit=9&access_token=${encodeURIComponent(accessToken)}`;

    const response = await fetch(url);
    if (!response.ok) {
      const errorText = await response.text();
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Instagram Graph API request failed.',
          details: errorText,
        }),
      };
    }

    const data = await response.json();
    const posts = (data.data || []).map((item) => ({
      id: item.id,
      caption: item.caption || '',
      mediaType: item.media_type,
      mediaUrl: item.media_url || null,
      thumbnailUrl: item.thumbnail_url || null,
      permalink: item.permalink,
      timestamp: item.timestamp,
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        username: 'abadnursery',
        posts,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Unexpected error fetching Instagram feed.',
        details: err instanceof Error ? err.message : String(err),
      }),
    };
  }
}
