export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        fleet: {
          ink: "#18201c",
          muted: "#667069",
          saffron: "#f47b20",
          green: "#2c9f6b",
          leaf: "#e8f6ef",
          cream: "#fffaf2",
          line: "#e8e2d8"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(24, 32, 28, 0.10)"
      }
    }
  },
  plugins: []
};
