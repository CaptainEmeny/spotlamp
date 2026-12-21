const passwordHash = await bcrypt.hash(password, 10);

await prisma.user.create({
  data: {
    username,
    email,
    passwordHash
  }
});