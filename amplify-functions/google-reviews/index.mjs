/**
 * AWS Lambda handler (Node.js 20+) for Abad Nursery & Farm live Google Maps reviews.
 * Keeps GOOGLE_PLACES_API_KEY private on AWS — never exposed to the Angular frontend.
 *
 * Required Environment Variables:
 *   GOOGLE_PLACES_API_KEY  - Google Cloud API key with Places API (New) enabled
 *   GOOGLE_PLACE_ID        - Your Abad Nursery Google Maps Place ID
 *
 * Optional Environment Variable:
 *   ALLOWED_ORIGIN         - Your live Amplify URL (defaults to '*' for easy testing)
 */
const FIELD_MASK = 'rating,userRatingCount,googleMapsUri,reviews';

function buildHeaders(origin) {
  return {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=1800',
  };
}

export async function handler(event) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  const headers = buildHeaders(allowedOrigin);
  const method = event?.requestContext?.http?.method || event?.httpMethod || 'GET';

  if (method === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Missing GOOGLE_PLACES_API_KEY or GOOGLE_PLACE_ID environment variables.',
      }),
    };
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const response = await fetch(url, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Google Places API request failed.',
          details: errorText,
        }),
      };
    }

    const place = await response.json();
    const reviews = (place.reviews || []).map((rev, idx) => ({
      id: rev.name || `google-rev-${idx + 1}`,
      author: {
        name: rev.authorAttribution?.displayName || 'Google Local Guide',
        profilePhotoUrl: rev.authorAttribution?.photoUri || undefined,
      },
      rating: rev.rating ?? 5,
      relativePublishTimeDescription: rev.relativePublishTimeDescription || 'Google Maps',
      text: rev.originalText?.text || rev.text?.text || '',
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        averageRating: place.rating ?? null,
        totalReviewCount: place.userRatingCount ?? reviews.length,
        profileUrl: place.googleMapsUri || null,
        reviews,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: 'Unexpected error fetching Google Maps reviews.',
        details: err instanceof Error ? err.message : String(err),
      }),
    };
  }
}
