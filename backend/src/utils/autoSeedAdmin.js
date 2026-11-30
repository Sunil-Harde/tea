import { User } from '../models/User.js';

/**
 * Automatically ensures default Admin account exists on server startup
 * Credentials:
 *   Username: admin
 *   Email: admin@tirangatea.in (also accepts admin@tirangatea.com)
 *   Password: Admin@12345 (bcrypt hashed)
 *   Role: admin
 *   Status: Active
 */
export const autoSeedAdmin = async () => {
  try {
    const defaultUsername = 'admin';
    const defaultEmail = 'admin@tirangatea.in';
    const defaultPass = 'Admin@12345';

    // Look for existing admin by role, username, or known admin emails
    let admin = await User.findOne({
      $or: [
        { role: 'admin' },
        { username: defaultUsername },
        { email: defaultEmail },
        { email: 'admin@tirangatea.com' },
      ],
    });

    if (!admin) {
      console.log('⚡ [AutoSeed] No admin account detected. Automatically creating default admin account...');
      admin = new User({
        name: 'Tiranga Store Owner',
        username: defaultUsername,
        email: defaultEmail,
        phone: '8390092632',
        password: defaultPass, // pre-save hook hashes with bcrypt
        role: 'admin',
        status: 'Active',
        isPhoneVerified: true,
        isEmailVerified: true,
      });
      await admin.save();
      console.log(`✅ [AutoSeed] Default Admin successfully created:`);
      console.log(`   Username: ${defaultUsername}`);
      console.log(`   Email: ${defaultEmail}`);
      console.log(`   Role: admin`);
      console.log(`   Status: Active`);
    } else {
      // Ensure existing admin record has all required fields updated
      let needsSave = false;

      if (admin.username !== defaultUsername) {
        admin.username = defaultUsername;
        needsSave = true;
      }
      if (admin.email !== defaultEmail) {
        admin.email = defaultEmail;
        needsSave = true;
      }
      if (admin.role !== 'admin') {
        admin.role = 'admin';
        needsSave = true;
      }
      if (admin.status !== 'Active') {
        admin.status = 'Active';
        needsSave = true;
      }

      // Check if current password matches defaultPass
      const isPasswordValid = await admin.matchPassword(defaultPass);
      if (!isPasswordValid) {
        console.log('⚡ [AutoSeed] Synchronizing admin password to default pass...');
        admin.password = defaultPass; // will be hashed by pre-save hook
        needsSave = true;
      }

      if (needsSave) {
        await admin.save();
        console.log(`✅ [AutoSeed] Default Admin synchronized & ready: username=${admin.username}, email=${admin.email}, status=${admin.status}`);
      } else {
        console.log(`✅ [AutoSeed] Verified existing Admin: username=${admin.username}, email=${admin.email}, status=${admin.status}`);
      }
    }
  } catch (error) {
    console.error('❌ [AutoSeed Error] Failed to auto-seed admin user:', error.message);
  }
};
