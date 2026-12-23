import Joi from 'joi';

const CATEGORIES = [
  'Custom Cake',
  'Pastries & Small Chops',
  'Foods & Catering',
  'Drinks & Ice Cream',
  'Event Services',
  'Culinary Training',
];

function getLocalToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const nameMessages = {
  'any.required': 'Please enter your name.',
  'string.empty': 'Please enter your name.',
  'string.min': 'Name must be at least 2 characters.',
  'string.max': 'Name must be 60 characters or less.',
  'string.pattern.base': 'Use letters, spaces, hyphens or apostrophes only.',
};

const phoneMessages = {
  'any.required': 'Please enter your phone number.',
  'string.empty': 'Please enter your phone number.',
  'phone.invalid': 'Enter a valid phone number, e.g. 0803 321 0558.',
};

const dateMessages = {
  'any.required': 'Please choose a date.',
  'date.base': 'Please choose a valid date.',
  'date.format': 'Please choose a valid date.',
  'date.min': 'Choose today or a later date.',
};

const notesMessages = {
  'string.max': 'Please keep details under 500 characters.',
};

function createOrderSchema() {
  const todayStr = getLocalToday();

  return Joi.object({
    category: Joi.string()
      .valid(...CATEGORIES)
      .required()
      .messages({
        'any.required': 'Please choose a category.',
        'string.empty': 'Please choose a category.',
        'any.only': 'Please choose a valid category.',
      }),
    itemName: Joi.string()
      .trim()
      .min(2)
      .max(120)
      .required()
      .messages({
        'any.required': 'Please enter the item you want.',
        'string.empty': 'Please enter the item you want.',
        'string.min': 'Item must be at least 2 characters.',
        'string.max': 'Item must be 120 characters or less.',
      }),
    customerName: Joi.string()
      .trim()
      .min(2)
      .max(60)
      .pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/)
      .required()
      .messages(nameMessages),
    customerPhone: Joi.string()
      .trim()
      .required()
      .custom((value, helpers) => {
        const digits = value.replace(/\D/g, '');
        let local = digits;

        if (digits.startsWith('234')) local = digits.slice(3);
        else if (digits.startsWith('0')) local = digits.slice(1);

        if (!/^\d{10}$/.test(local)) return helpers.error('phone.invalid');
        return value;
      })
      .messages(phoneMessages),
    pickupDate: Joi.date()
      .iso()
      .empty('')
      .min(todayStr)
      .required()
      .messages(dateMessages),
    eventDate: Joi.when('category', {
      is: 'Event Services',
      then: Joi.date()
        .iso()
        .empty('')
        .min(Joi.ref('pickupDate'))
        .required()
        .messages({
          ...dateMessages,
          'any.required': 'Please choose the event date.',
          'string.empty': 'Please choose the event date.',
          'date.min': 'Event date must be on or after the pickup date.',
        }),
      otherwise: Joi.optional().allow(''),
    }),
    notes: Joi.string().trim().max(500).allow('').optional().messages(notesMessages),
  });
}

export function validateOrderValues(values) {
  const { error } = createOrderSchema().validate(values, {
    abortEarly: false,
    allowUnknown: false,
    convert: true,
  });

  if (!error) return { isValid: true, errors: {} };

  const errors = {};
  error.details.forEach((detail) => {
    const key = detail.path[0] || 'form';
    if (!errors[key]) errors[key] = detail.message;
  });

  return { isValid: false, errors };
}
