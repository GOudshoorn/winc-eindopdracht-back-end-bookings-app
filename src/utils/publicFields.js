// Velden die we teruggeven voor users en hosts: alles behalve het wachtwoord.
// Gebruik deze als `select` in elke Prisma-query op user of host.

export const userPublicFields = {
  id: true,
  username: true,
  name: true,
  email: true,
  phoneNumber: true,
  pictureUrl: true,
};

export const hostPublicFields = {
  id: true,
  username: true,
  name: true,
  email: true,
  phoneNumber: true,
  pictureUrl: true,
  aboutMe: true,
};
