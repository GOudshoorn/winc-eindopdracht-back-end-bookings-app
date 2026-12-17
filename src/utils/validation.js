import BadRequestError from "../errors/BadRequestError.js";

const isMissing = (value) => value === undefined || value === null || value === "";

// Voor POST: alle velden zijn verplicht. Geeft een object terug met alléén
// de toegestane velden, anders dan geef je een vrijbrief voor onzin info
export const getCreateData = (body, fields) => {
  const missing = fields.filter((field) => isMissing(body?.[field]));

  if (missing.length > 0) {
    throw new BadRequestError(`Missing required fields: ${missing.join(", ")}`);
  }

  return Object.fromEntries(fields.map((field) => [field, body[field]]));
};

// Alles PUT is niet verplicht, maar als ze worden meegegeven moeten ze wel iets bevatten
export const getUpdateData = (body, fields) => {
  const data = Object.fromEntries(
    fields.filter((field) => body?.[field] !== undefined).map((field) => [field, body[field]])
  );

  if (Object.keys(data).length === 0) {
    throw new BadRequestError(`Provide at least one of these fields: ${fields.join(", ")}`);
  }

  return data;
};
