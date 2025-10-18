import { MessageCircle, Users, TrendingUp, Zap, ChevronRight } from 'lucide-react';

function App() {
  const whatsappChannelLink = "https://whatsapp.com/channel/0029VbBRUrwHAdNVW533nA2V";

  const handleJoinChannel = () => {
    window.open(whatsappChannelLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(20,184,166,0.1),transparent_50%)]"></div>

      <div className="relative">
        {/* ================= NAVBAR ================= */}
        <nav className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Winning Trick Hura
              </span>
            </div>
          </div>
        </nav>

        {/* ================= HERO SECTION ================= */}
        <main className="container mx-auto px-4 sm:px-6 py-10 md:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex flex-wrap justify-center items-center space-x-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 shadow-sm">
              <TrendingUp className="w-4 h-4" />
              <span>Join thousands of members already winning</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 bg-clip-text text-transparent">
                Unlock Winning
              </span>
              <br />
              <span className="text-gray-900">Strategies Daily</span>
            </h1>

            <p className="text-base sm:text-lg md:text-2xl text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
              Get exclusive tips, tricks, and proven strategies delivered directly to your WhatsApp.
              Join the community that's changing the game.
            </p>

            <button
              onClick={handleJoinChannel}
              className="group relative inline-flex items-center space-x-2 sm:space-x-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 sm:px-10 py-3 sm:py-5 rounded-2xl text-base sm:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Join Channel Now</span>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-xs sm:text-sm text-gray-500 mt-4">Free forever · No spam · Unsubscribe anytime</p>
          </div>

          {/* ================= FEATURES SECTION ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto mt-14 sm:mt-20 px-2">
            {[
              {
                icon: <TrendingUp className="w-7 h-7 text-white" />,
                title: "Daily Winning Tips",
                text: "Receive carefully curated strategies and insights every single day to stay ahead of the competition.",
              },
              {
                icon: <Users className="w-7 h-7 text-white" />,
                title: "Exclusive Community",
                text: "Connect with like-minded winners and share experiences in our thriving WhatsApp community.",
              },
              {
                icon: <Zap className="w-7 h-7 text-white" />,
                title: "Instant Updates",
                text: "Get real-time notifications for breaking strategies and time-sensitive opportunities.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform shadow-lg mx-auto sm:mx-0">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 text-center sm:text-left">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-center sm:text-left">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* ================= CTA SECTION ================= */}
          <div className="max-w-3xl mx-auto mt-14 sm:mt-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Winning?
            </h2>
            <p className="text-emerald-50 text-base sm:text-lg mb-6 sm:mb-8">
              Join Winning Trick Hura today and transform your game with proven strategies.
            </p>
            <button
              onClick={handleJoinChannel}
              className="group inline-flex items-center space-x-2 sm:space-x-3 bg-white text-emerald-600 px-6 sm:px-10 py-3 sm:py-5 rounded-2xl text-base sm:text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Join Channel Now</span>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 text-center text-gray-600 border-t border-gray-200 mt-14 sm:mt-20">
          <p className="text-xs sm:text-sm">
            © 2025 Winning Trick Hura. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

