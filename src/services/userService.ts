// import { User } from '../models/userModel';
// import pool from '../config/database';

// export const createUser = async (user: User) => {
//   const result = await pool.query(
//     'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',
//     [user.name, user.email, user.password]
//   );
//   return result.rows[0];
// };

// export const getUsers = async () => {
//   const result = await pool.query('SELECT * FROM users');
//   return result.rows;
// };

// export const getUserById = async (id: number) => {
//   const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
//   return result.rows[0];
// };

// export const updateUser = async (id: number, user: User) => {
//   const result = await pool.query(
//     'UPDATE users SET name = $1, email = $2, password = $3 WHERE id = $4 RETURNING *',
//     [user.name, user.email, user.password, id]
//   );
//   return result.rows[0];
// };

// export const deleteUser = async (id: number) => {
//   const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
//   return result.rows[0];
// };



// Create an in-memory "mock database" for users
const mockDatabase = {
  users: [] as { id: number; name: string; email: string; password: string }[],
  nextId: 1, // This will simulate auto-increment behavior
};

// Function to create a user
export const createUser = async (user: { name: string; email: string; password: string }) => {
  const newUser = { 
    id: mockDatabase.nextId++, // Assigning the next available ID
    name: user.name,
    email: user.email,
    password: user.password,
  };
  mockDatabase.users.push(newUser); // Save to "mock" database
  return newUser;
};

// Function to get all users
export const getUsers = async () => {
  return mockDatabase.users;
};

// Function to get a user by ID
export const getUserById = async (id: number) => {
  const user = mockDatabase.users.find((user) => user.id === id);
  return user || null;
};

// Function to update a user by ID
export const updateUser = async (id: number, user: { name: string; email: string; password: string }) => {
  const existingUserIndex = mockDatabase.users.findIndex((user) => user.id === id);
  if (existingUserIndex === -1) return null; // User not found

  // Update user information
  mockDatabase.users[existingUserIndex] = { id, ...user };
  return mockDatabase.users[existingUserIndex];
};

// Function to delete a user by ID
export const deleteUser = async (id: number) => {
  const existingUserIndex = mockDatabase.users.findIndex((user) => user.id === id);
  if (existingUserIndex === -1) return null; // User not found

  // Remove the user from the "mock" database
  const [deletedUser] = mockDatabase.users.splice(existingUserIndex, 1);
  return deletedUser;
};
