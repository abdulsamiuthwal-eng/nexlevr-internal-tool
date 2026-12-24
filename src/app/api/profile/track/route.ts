import { apiError, apiSuccess } from '@/lib/api/response';
import { getCurrentSession } from '@/lib/auth/session';
import { createClient } from '@/lib/supabase/server';
import {
  ALL_NEXLEVR_TRACKS,
  formatTrackLabel,
  TRACK_LEVELS,
  type TrackLevel,
} from '@/lib/tracks';

export async function PATCH(request: Request) {
  const session = await getCurrentSession();
  if (!session?.profile) {
    return apiError('Unauthorized', 401);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return apiError('Invalid JSON payload.', 400);
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return apiError('Request body must be a JSON object.', 400);
  }

  const { trackName, trackLevel } = rawBody as {
    trackName?: string;
    trackLevel?: TrackLevel;
  };

  if (!trackName || !ALL_NEXLEVR_TRACKS.includes(trackName)) {
    return apiError('Please select a valid Nexlevr track.', 400);
  }

  if (!trackLevel || !TRACK_LEVELS.includes(trackLevel)) {
    return apiError('Please select a valid track level.', 400);
  }

  const formattedTrack = formatTrackLabel(trackName, trackLevel);
  const supabase = await createClient();
  const { error } = await supabase
    .from('profiles')
    .update({ track: formattedTrack })
    .eq('id', session.profile.id);

  if (error) {
    return apiError(error.message, 500);
  }

  return apiSuccess({ track: formattedTrack });
}
