async function greetUser(userId, userRepository) {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return `Hello, ${user.name}!`;
}

function greetLater(name, callback) {
  setTimeout(() => callback(`Hello, ${name}!`), 0);
}

module.exports = { greetUser, greetLater };
