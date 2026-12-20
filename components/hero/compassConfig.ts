import { COMPASS_CHOSEN_INDEX, COMPASS_FAMILIES } from "@/lib/careerFamilies";

/** Angle of each label, in degrees, measured clockwise from the +x axis (CSS frame). */
export const LABEL_ANGLES: number[] = COMPASS_FAMILIES.map((_, i) => -67.5 + i * 45);

/** Needle rotation (degrees, clockwise, 0 = pointing up) that points at the chosen label. */
export const NEEDLE_START = -140;
export const NEEDLE_FINAL = LABEL_ANGLES[COMPASS_CHOSEN_INDEX] + 90 + 720;
export const SWEEP_SECONDS = 2.6;

/** SVG viewBox is 320 units wide. Labels sit at 40 percent of the width from the centre. */
export const ORBIT_UNITS = 128;
