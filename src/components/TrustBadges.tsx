const badges = [
  { icon: "✓", text: "100% Free Consultation" },
  { icon: "🏛", text: "Licensed US Agents" },
  { icon: "🛡", text: "No Spam Guarantee" },
  { icon: "🔒", text: "Your data is secure and protected" },
];

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
      {badges.map((badge) => (
        <div
          key={badge.text}
          className="flex items-center gap-2 bg-white border border-blue-100 rounded-lg p-3 text-sm text-gray-700"
        >
          <span className="text-lg" aria-hidden>{badge.icon}</span>
          <span className="font-medium leading-tight">{badge.text}</span>
        </div>
      ))}
    </div>
  );
}
