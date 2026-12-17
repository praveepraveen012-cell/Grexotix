const {
  contactEnquirySchema,
  trainingEnquirySchema,
  eventRegistrationSchema,
  careerApplicationSchema,
  internshipApplicationSchema,
  newsletterSchema,
} = require('../utils/validators');
const { AppError } = require('../utils/errors');
const { hashIp } = require('../utils/security');
const { createEnquiry, subscribeNewsletter } = require('../services/enquiryService');
const { saveResumeFile, deleteResumeFile } = require('../middleware/uploadResume');

function assertNotSpam(parsed) {
  if (parsed.website && parsed.website.trim().length > 0) {
    throw new AppError(400, 'INVALID_SUBMISSION', 'Submission could not be accepted.');
  }
  if (parsed.formStartedAt && Date.now() - parsed.formStartedAt < 800) {
    throw new AppError(429, 'SUBMITTED_TOO_FAST', 'Please take a moment to review your details before submitting.');
  }
}

function getContext(req) {
  return {
    idempotencyKey: req.get('Idempotency-Key') || req.get('X-Idempotency-Key') || null,
    ipHash: hashIp(req.ip),
  };
}

async function submitContact(req, res, next) {
  try {
    const data = contactEnquirySchema.parse(req.body);
    assertNotSpam(data);

    const saved = await createEnquiry(
      {
        enquiryType: 'CONTACT',
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        country: data.country,
        interestedService: data.interestedService || data.enquiryType,
        message: data.message,
        sourcePage: data.sourcePage || '/contact-us',
        metadata: { selectedEnquiryCategory: data.enquiryType },
      },
      getContext(req),
    );

    return res.status(201).json({
      data: saved,
      message: `Thank you for contacting Grexotix! Your enquiry has been submitted successfully. Our team will get back to you soon. Reference number: ${saved.referenceCode}.`,
    });
  } catch (err) {
    return next(err);
  }
}

async function submitTraining(req, res, next) {
  try {
    const data = trainingEnquirySchema.parse(req.body);
    assertNotSpam(data);

    const saved = await createEnquiry(
      {
        enquiryType: 'TRAINING',
        fullName: data.contactPerson,
        organization: data.institutionName,
        email: data.email,
        phone: data.phone,
        country: 'India',
        interestedService: 'Campus to Corporate Training',
        trainingProgram: data.trainingRequirement,
        participantsCount: data.participantsCount,
        trainingFormat: data.trainingFormat,
        message: data.additionalRequirements || `Training enquiry for ${data.trainingRequirement}`,
        sourcePage: data.sourcePage || '/campus-to-corporate',
      },
      getContext(req),
    );

    return res.status(201).json({
      data: saved,
      message: `Thank you for contacting Grexotix! Your enquiry has been submitted successfully. Our team will get back to you soon. Reference number: ${saved.referenceCode}.`,
    });
  } catch (err) {
    return next(err);
  }
}

async function submitEventRegistration(req, res, next) {
  try {
    const data = eventRegistrationSchema.parse(req.body);
    assertNotSpam(data);

    const saved = await createEnquiry(
      {
        enquiryType: 'EVENT',
        fullName: data.fullName,
        organization: data.institutionName,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp,
        country: 'India',
        interestedService: data.trainingCategories.join(', '),
        participantsCount: data.participantsCount,
        trainingFormat: data.preferredMode,
        preferredDuration: data.preferredDuration,
        preferredDate: data.preferredDate,
        message: data.additionalNotes || 'Event / Training / Workshop Registration',
        sourcePage: data.sourcePage || '/register-for-events',
        metadata: {
          designation: data.designation,
          yearOfStudy: data.yearOfStudy || null,
          trainingCategories: data.trainingCategories,
          venueAvailable: data.venueAvailable,
          referralSource: data.referralSource,
          agreeUpdates: data.agreeUpdates,
        },
      },
      getContext(req),
    );

    return res.status(201).json({
      data: saved,
      message: `Thank you for contacting Grexotix! Your registration has been submitted successfully. Our team will get back to you soon. Reference number: ${saved.referenceCode}.`,
    });
  } catch (err) {
    return next(err);
  }
}

async function submitCareer(req, res, next) {
  let savedResume = null;
  try {
    const data = careerApplicationSchema.parse(req.body);
    assertNotSpam(data);

    if (req.file) {
      savedResume = await saveResumeFile(req.file);
    }

    const saved = await createEnquiry(
      {
        enquiryType: 'CAREER',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: 'India',
        interestedService: data.position,
        message: data.message,
        sourcePage: data.sourcePage || '/careers',
        resume: savedResume,
        metadata: {
          experienceLevel: data.experienceLevel,
          yearsOfExperience: data.yearsOfExperience || null,
          portfolioUrl: data.portfolioUrl || null,
          resumeOriginalName: savedResume?.originalName || null,
        },
      },
      getContext(req),
    );

    return res.status(201).json({
      data: saved,
      message: `Thank you for contacting Grexotix! Your application for ${data.position} has been submitted successfully. Our team will get back to you soon. Reference number: ${saved.referenceCode}.`,
    });
  } catch (err) {
    if (savedResume?.storageKey) {
      await deleteResumeFile(savedResume.storageKey);
    }
    return next(err);
  }
}

async function submitInternship(req, res, next) {
  try {
    const data = internshipApplicationSchema.parse(req.body);
    assertNotSpam(data);

    const saved = await createEnquiry(
      {
        enquiryType: 'INTERNSHIP',
        fullName: data.fullName,
        organization: data.institutionName,
        email: data.email,
        phone: data.phone,
        country: 'India',
        interestedService: `Internship - ${data.coreTrack}`,
        preferredDuration: data.duration,
        message: data.message || `Internship request (${data.internshipType}) for ${data.coreTrack}`,
        sourcePage: data.sourcePage || '/internship',
        metadata: {
          dateOfBirth: data.dateOfBirth || null,
          internshipType: data.internshipType,
          degree: data.degree,
          department: data.department,
          yearOfStudy: data.yearOfStudy,
          proficientSkills: data.proficientSkills,
          joiningTimeline: data.joiningTimeline,
          referredThrough: data.referredThrough,
          portfolioUrl: data.portfolioUrl || null,
        },
      },
      getContext(req),
    );

    return res.status(201).json({
      data: saved,
      message: `Thank you for contacting Grexotix! Your internship application has been submitted successfully. Our team will get back to you soon. Reference number: ${saved.referenceCode}.`,
    });
  } catch (err) {
    return next(err);
  }
}

async function submitNewsletter(req, res, next) {
  try {
    const data = newsletterSchema.parse(req.body);
    if (data.website && data.website.trim().length > 0) {
      throw new AppError(400, 'INVALID_SUBMISSION', 'Submission could not be accepted.');
    }

    const result = await subscribeNewsletter({
      email: data.email,
      source: data.source,
      ipHash: hashIp(req.ip),
    });

    return res.status(201).json({
      data: result,
      message: 'You are subscribed to Grexotix updates.',
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  submitContact,
  submitTraining,
  submitEventRegistration,
  submitCareer,
  submitInternship,
  submitNewsletter,
};
