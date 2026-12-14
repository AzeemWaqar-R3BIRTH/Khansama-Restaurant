import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGENCY_CONTACT,
  AGENCY_LOGO_URL,
  CHAPTER_ONE_HOOK,
  COST_OF_DOING_NOTHING,
  DIRECT_RIVALS,
  KHANSAMAA_PROFILE,
  OBSERVED_INSTAGRAM_EVIDENCE,
  OPERATING_MODELS,
  OPTIONAL_ADDONS,
  OWNER_PRIORITIES,
  PEACE_OF_MIND_RESPONSIBILITIES,
  REPORTING_METRICS,
  ROADMAP_PHASES,
  SCOPE_BOUNDARIES,
  SERVICES_DATA,
  TRANSFORMATION_DIMENSIONS,
} from '../data/khansamaaData';
import { DIVE_DURATION_SEC, evaluateDivePose } from './diveTimeline';
import {
  buildInquiryBody,
  buildInquirySubject,
  calculateTotalRetainerPkr,
  generatePlainTextBrief,
  rankServicesByPriorities,
} from './proposalLogic';

function collectStrings(value: unknown, bucket: string[]): void {
  if (typeof value === 'string') {
    bucket.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, bucket));
  } else if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([k, v]) => {
      // Skip external URLs & internal CSS/id slugs which legally contain URL hyphens
      if (k === 'id' || k === 'image' || k === 'mapsQueryUrl' || k === 'instagramUrl' || k === 'website') {
        return;
      }
      collectStrings(v, bucket);
    });
  }
}

test('evaluateDivePose clamps strictly to [0, 1] and completes 2.45s brass lid & FOV dive', () => {
  const before = evaluateDivePose(-0.5, DIVE_DURATION_SEC);
  assert.equal(before.t, 0);
  assert.equal(before.claspAngleRad, 0);
  assert.equal(before.lidAngleRad, 0);
  assert.equal(before.fovDeg, 40);
  assert.equal(before.veilOpacity, 0);
  assert.equal(before.completed, false);

  const mid = evaluateDivePose(DIVE_DURATION_SEC * 0.5, DIVE_DURATION_SEC);
  assert.ok(mid.claspAngleRad > 1.0);
  assert.ok(mid.lidAngleRad >= 2.0); // ~118 deg open
  assert.ok(mid.steamIntensity > 0);
  assert.ok(mid.vortexGlow > 0.5);

  const after = evaluateDivePose(DIVE_DURATION_SEC + 2, DIVE_DURATION_SEC);
  assert.equal(after.t, 1);
  assert.ok(after.lidAngleRad > 2.04);
  assert.equal(after.fovDeg, 74); // base 40 + 34 deg widening
  assert.equal(after.veilOpacity, 1);
  assert.equal(after.completed, true);
  assert.ok(after.cameraPos[1] > 0.68, 'camera should stay safely above interior spice mandala disc');

  // Ensure custom orbited desktop camera framing blends smoothly without snapping
  const orbitedStart = evaluateDivePose(0, DIVE_DURATION_SEC, {
    startCamPos: [3.2, 2.25, 3.7],
    startTarget: [0, 0.56, 0.15],
    startFovDeg: 40,
  });
  assert.deepEqual(orbitedStart.cameraPos, [3.2, 2.25, 3.7]);
  const orbitedEnd = evaluateDivePose(DIVE_DURATION_SEC, DIVE_DURATION_SEC, {
    startCamPos: [3.2, 2.25, 3.7],
    startTarget: [0, 0.56, 0.15],
    startFovDeg: 40,
  });
  assert.deepEqual(orbitedEnd.cameraPos, [0, 0.92, 0.08]);
  assert.deepEqual(orbitedEnd.lookAt, [0, 0.64, 0]);

  // Centered starts must keep zero horizontal drift throughout the entire dive
  for (const frac of [0, 0.15, 0.35, 0.55, 0.75, 0.9, 1]) {
    const sample = evaluateDivePose(DIVE_DURATION_SEC * frac, DIVE_DURATION_SEC);
    assert.equal(sample.cameraPos[0], 0);
    assert.equal(sample.lookAt[0], 0);
  }
});

test('Official Rex Media logo path is configured and all raw IG screenshots are removed from audit data', () => {
  assert.equal(AGENCY_LOGO_URL, '/assets/aistudio/IMG_8489_da13add6.jpeg');
  assert.equal(OBSERVED_INSTAGRAM_EVIDENCE.length, 6);
  const serialized = JSON.stringify(OBSERVED_INSTAGRAM_EVIDENCE);
  assert.equal(serialized.includes('image_f33d021f'), false);
  assert.equal(serialized.includes('image_4af92794'), false);
  assert.equal(serialized.includes('image_6bdae8f9'), false);
  assert.equal(serialized.includes('image_a84c28a2'), false);
});

test('SERVICES_DATA defines all 8 services totaling strictly PKR 350,000/month and complete 12-point justifications', () => {
  assert.equal(SERVICES_DATA.length, 8);
  assert.equal(calculateTotalRetainerPkr(SERVICES_DATA), 350000);
  assert.deepEqual(
    DIRECT_RIVALS.map((r) => r.name),
    ['Malima Restaurant', 'Hungry Habibi', 'Ridan', 'Sufraq']
  );

  for (const srv of SERVICES_DATA) {
    assert.ok(srv.A_currentProblem.length > 10);
    assert.ok(srv.B_whyNecessary.length > 10);
    assert.ok(srv.C_costOfInaction.length > 10);
    assert.ok(srv.D_proposedSolution.length > 10);
    assert.ok(srv.E_immediateImprovements.length >= 1);
    assert.ok(srv.F_customerBenefits.length >= 1);
    assert.ok(srv.G_businessBenefits.length >= 1);
    assert.ok(srv.H_financialBenefits.length > 10);
    assert.ok(srv.I_operationalBenefits.length >= 1);
    assert.ok(srv.J_timeSavingsPeaceOfMind.length > 10);
    assert.ok(srv.K_measurableIndicators.length >= 1);
    assert.ok(srv.L_longTermValue.length > 10);
    assert.equal(srv.journeyImpact.length, 6);
  }
});

test('rankServicesByPriorities prioritizes celebration & portal modules when bookCelebrations is selected', () => {
  const rec = rankServicesByPriorities(['bookCelebrations']);
  assert.equal(rec.selectedPriorityLabels.length, 1);
  assert.ok(rec.primaryServices.some((s) => s.id === 'metaAds'));
  assert.ok(rec.primaryServices.some((s) => s.id === 'bookingPortal'));
  assert.ok(rec.highlightedStations.includes('metaAds'));
});

test('Chapter 01 hook, phone +923102908090, and Chapter 08 pricing sync cleanly across calculator-free briefs', () => {
  assert.equal(AGENCY_CONTACT.phoneDisplay, '+923102908090');
  assert.equal(AGENCY_CONTACT.subdomain, 'khansama.rexmedia.ae');

  const brief = generatePlainTextBrief({
    selectedPriorityIds: ['fillWeeknights', 'directDelivery'],
    focusedServiceId: 'bookingPortal',
    selectedAddonIds: ['portalBuild'],
  });

  assert.ok(brief.includes(CHAPTER_ONE_HOOK));
  assert.ok(brief.includes('+923102908090'));
  assert.ok(brief.includes('PKR 350,000'));
  assert.ok(brief.includes('PKR 65,000'));
  assert.equal(/simulator/i.test(brief), false);
  assert.match(brief, /does not constitute a binding contract/i);

  const inquiryBody = buildInquiryBody({
    selectedPriorityIds: ['fillWeeknights'],
    focusedServiceId: 'bookingPortal',
    selectedAddonIds: [],
  });
  assert.ok(inquiryBody.includes('PKR 350,000'));
  assert.ok(!/[-–—]/.test(buildInquirySubject()));
  assert.ok(!/[-–—]/.test(inquiryBody));
});

test('Strict punctuation rule: zero hyphens or dashes (-, –, —) in rendered proposal copy & brief', () => {
  const strings: string[] = [];
  collectStrings(
    {
      AGENCY_CONTACT,
      CHAPTER_ONE_HOOK,
      KHANSAMAA_PROFILE,
      OBSERVED_INSTAGRAM_EVIDENCE,
      DIRECT_RIVALS,
      OWNER_PRIORITIES,
      SERVICES_DATA,
      TRANSFORMATION_DIMENSIONS,
      COST_OF_DOING_NOTHING,
      OPERATING_MODELS,
      PEACE_OF_MIND_RESPONSIBILITIES,
      REPORTING_METRICS,
      ROADMAP_PHASES,
      OPTIONAL_ADDONS,
      SCOPE_BOUNDARIES,
    },
    strings
  );

  const brief = generatePlainTextBrief({
    selectedPriorityIds: ['fillWeeknights', 'bookCelebrations'],
    focusedServiceId: 'visualBrand',
    selectedAddonIds: ['portalBuild', 'extraShoot'],
  });
  strings.push(brief);

  const offending = strings.filter((s) => /[-–—]/.test(s));
  assert.deepEqual(offending, []);
});
