// Usage: node scripts/hash-password.mjs "your password"
import bcrypt from 'bcryptjs';

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "your password"');
  process.exit(1);
}
const hash = bcrypt.hashSync(password, 12);
// The admin password is changed in Admin → Password; this prints a hash for setting it by hand if ever needed.
console.log('\nPut this in content/admin.json as "passwordHash":');
console.log(`${hash}\n`);
