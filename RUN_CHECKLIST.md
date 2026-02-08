# ✅ Pre-Flight Checklist

## Before Running `npm run dev`

### System Requirements
- [ ] Node.js >= 18 installed
  ```bash
  node --version
  # Should show v18.x.x or higher
  ```

- [ ] npm installed (comes with Node.js)
  ```bash
  npm --version
  # Should show 9.x.x or higher
  ```

### Project Setup
- [ ] In the correct project directory
  ```bash
  pwd
  # Should show /path/to/fantasy-sports-app
  ```

- [ ] All files present
  ```bash
  ls
  # Should see: components/, styles/, App.tsx, package.json, etc.
  ```

### Installation
- [ ] Dependencies installed
  ```bash
  npm install
  # Wait for installation to complete
  ```

- [ ] No installation errors
  - Check for any ERROR messages in terminal
  - Warnings are usually OK

### Port Availability
- [ ] Port 3000 is available
  ```bash
  # If port 3000 is busy, kill the process:
  npx kill-port 3000
  ```

---

## 🚀 Launch Command

Once all checkboxes are complete:

```bash
npm run dev
```

---

## ✅ Success Indicators

After running `npm run dev`, you should see:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

Browser should automatically open to `http://localhost:3000`

---

## 🎮 Test Login

Once the app loads:

1. You should see the splash screen (2 seconds)
2. Then the login screen
3. Use these credentials:
   - **Email:** demo@fantasy11.com
   - **Password:** demo123
4. Or click "Create Account" to register

---

## 🐛 If Something Goes Wrong

### Installation Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port Issues
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Build Issues
```bash
# Clear build cache
rm -rf dist
npm run dev
```

### Still Having Issues?
- Check `SETUP_INSTRUCTIONS.md` - Troubleshooting section
- Verify Node.js version: `node --version`
- Check browser console for errors (F12)

---

## 📚 After Launch

Once running, explore:
- [ ] Login/Register functionality
- [ ] Home screen with matches
- [ ] Team creation flow
- [ ] Contest system
- [ ] Wallet features
- [ ] Settings screens
- [ ] Refer & Earn

---

## 🎯 Quick Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check code quality
npm run lint
```

---

**Ready? Let's go! 🚀**

```bash
npm install
npm run dev
```
