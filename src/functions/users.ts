import fs from "node:fs/promises";

export const createuser = async (user: {
  name: string;
  email: string;
  password: string;
  address: string;
}) => {
  const users = await import("../data/users.json", {
    with: { type: "json" },
  }).then((m) => m.default);

  const id = users.length + 1;

  users.push({ id, ...user });
  await fs.writeFile("./src/data/users.json", JSON.stringify(users, null, 2));

  return id;
};
