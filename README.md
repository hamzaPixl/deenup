# DeenUp 🕌

**Competitive Islamic Quiz Platform**

DeenUp combines serious Islamic learning with gamified competition. Think Duolingo meets Chess.com for Islamic education - earn points, climb rankings, and deepen your knowledge through theologically validated questions.

## 🎯 Features

- **🎮 Competitive Quiz Games**: 15-question matches with ELO-based matchmaking
- **📚 Sourced Learning**: Every question includes precise Islamic source citations
- **🏆 Ranking System**: Seasonal competitions with global leaderboards
- **💬 Community Chat**: Themed discussion rooms and direct messaging
- **📖 Learning Module**: Preparatory content organized by Islamic themes
- **⚡ Real-time Gameplay**: Live matches with WebSocket synchronization

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- React Native CLI
- iOS Simulator / Android Emulator

### Installation

```bash
git clone <repository-url>
cd deenup
npm install

# For mobile development
cd mobile && npm install

# For web development
cd web && npm install

# For backend development
cd backend && npm install
```

### Development

```bash
# Start the backend API
npm run server

# Start mobile development (choose platform)
npm run android  # Android emulator
npm run ios      # iOS simulator

# Start web development
npm run web:dev
```

### First-time Setup

1. Configure Supabase connection in `.env`
2. Run database migrations: `npm run db:migrate`
3. Seed initial questions: `npm run seed:questions`
4. Launch mobile app or web interface

## 🎮 How to Play

### Game Modes
- **Ranked**: Competitive matches affecting your ELO rating
- **Unranked**: Practice mode without ELO impact
- **Local**: Play with friends using room codes

### Themes Available
- 📖 **Coran**: Quranic verses, meanings, and context
- 🕌 **Prophètes**: Stories and teachings of all prophets
- ⭐ **Muhammad ﷺ**: Life, hadith, and sira of Prophet Muhammad
- ⚖️ **Fiqh**: Islamic jurisprudence (Maliki school)
- 📜 **Histoire**: Canonical Islamic history
- 👥 **Compagnons**: Lives and stories of companions

### Scoring System
- **Easy questions**: 100 base points (15 seconds)
- **Intermediate**: 200 base points (20 seconds)
- **Advanced**: 400 base points (30 seconds)
- **Bonus**: Extra points for rapid advanced answers

### DeenUp Points
Earn special currency through daily play and skilled gameplay. Use points for:
- ⏱️ +5 second time extensions
- 🎯 Double points on questions
- 💡 Contextual hints

*Note: DeenUp Points cannot be purchased - only earned through gameplay*

## 🏗️ Project Structure

```
deenup/
├── mobile/          # React Native mobile app
├── web/            # Next.js web interface
├── backend/        # Node.js API server
├── shared/         # Shared types and utilities
└── docs/          # Additional documentation
```

## 🌍 Languages

- **Launch**: French 🇫🇷
- **V2**: Dutch 🇳🇱
- **V3**: English 🇺🇸
- **Future**: Arabic, Urdu, and other languages

## 📱 Platforms

- **Primary**: iOS and Android (React Native)
- **Secondary**: Web browser (Next.js)
- **Future**: TV mode for group play in mosques and schools

## 🎓 Educational Approach

DeenUp prioritizes accuracy and authenticity:

- **Source Requirements**: Every question includes precise citations (Quran verses, hadith references, scholarly texts)
- **Validation Process**: Fiqh questions reviewed by qualified imams
- **Post-Game Learning**: Detailed explanations and educational context for each question
- **Community Corrections**: Error reporting system for continuous improvement

## 🤝 Contributing

We welcome contributions from the Muslim community! Ways to help:

1. **Question Submission**: Suggest new questions with proper Islamic sources
2. **Translation**: Help translate content to new languages
3. **Code Contributions**: Submit pull requests for features or bug fixes
4. **Content Validation**: Help verify question accuracy and sources
5. **Testing**: Report bugs and suggest improvements

### Contribution Guidelines

- All questions must include precise Islamic source citations
- Fiqh questions should follow Maliki school (other schools considered for future versions)
- Maintain respectful tone in all content and discussions
- Test thoroughly before submitting pull requests

## 📞 Support

- **Issues**: Report bugs via GitHub Issues
- **Questions**: Community discussions in app chat rooms
- **Content Corrections**: Use in-app reporting for question errors
- **Feature Requests**: Submit detailed proposals via GitHub

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Islamic scholars and imams providing content validation
- The global Muslim community for feedback and support
- Open source contributors making this platform possible

---

**DeenUp** - *Elevate Your Islamic Knowledge Through Friendly Competition* 🌙