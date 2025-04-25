/** @type {import('tailwindcss').Config} */
export default {
  mode: "jit",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        "move-up-down": "move-up-down 0.4s ease-in-out",
        "move-left-down": "move-left-down 0.7s ease-in-out",
        "move-left3": "move-left3 0.7s ease-in-out forwards",
        "move-up": "move-up 0.5s ease-in-out",
        "move-down2": "move-down2 0.7s ease-in forwards",
        moveAndSlide: "moveAndSlide 0.7s ease-in-out",
        moveAndSlide3: "moveAndSlide3 0.4s ease-in-out",
        moveAndSlide2: "moveAndSlide 0.7s ease-in-out",
        moveAndSlideicons: "moveAndSlideicons 0.4s ease-in-out",
        bounceWave: "bounceWave 1s ease-in-out infinite",
        bounceWave2: "bounceWave2 1s ease-in-out infinite",
        move: "move 1s ease-in-out forwards",
        "move-up-down2": "move-up-down2 0.5s ease-in-out",
        "move-Up1": "move-Up1 0.8s ease-in-out forwards",
        // 3D Extrusion Effect
        '3d-extrude': 'text3d 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        // Bounce effect for the number
        'bounce': 'bounce 1s infinite',
      },
      keyframes: {

         // 3D Text Extrusion Animation
         text3d: {
          '0%': {
            transform: 'translateZ(0) rotateX(0)',
            textShadow: 'none',
          },
          '100%': {
            transform: 'translateZ(40px) rotateX(10deg)',
            textShadow: `
              1px 1px 0 #d1d1d1,
              2px 2px 0 #c2c2c2,
              3px 3px 0 #b3b3b3,
              4px 4px 0 #a4a4a4,
              5px 5px 0 #959595,
              6px 6px 0 #868686,
              7px 7px 0 #777777,
              8px 8px 0 #686868,
              9px 9px 0 #595959,
              10px 10px 0 #4a4a4a,
              15px 15px 20px rgba(0, 0, 0, 0.3)
            `,
          },
        },
        // Bounce Animation
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      

        move: {
          "0%": { opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "move-up-down": {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0)" },
        },
        "move-left-down": {
          "0%": { transform: "translateX(0) translateY(0)" },
          "50%": { transform: "translateX(-15px) translateY(-10px)" },
          "100%": { transform: "translateX(0) translateY(0)" },
        },
        "move-left3": {
          "0%": { transform: "translateX(0) translateY(0)", opacity: 0 },
          "50%": {
            transform: "translateX(-15px) translateY(-10px)",
            opacity: 0,
          },
          "100%": { transform: "translateX(0) translateY(0)", opacity: 1 },
        },
        "move-up": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-20px)" }, // Made it move up in a linear fashion
        },
        "move-down2": {
          "0%": { transform: "translateY(0)", opacity: 0 },
          "70%": { transform: "translateY(-20px)", opacity: 1 }, // Made it move up in a linear fashion
          "100%": { transform: "translateY(-20px)", opacity: 1 }, // Made it move up in a linear fashion
        },
        "move-Up1": {
          "0%": { transform: "translateY(0)", opacity: 0 },
          "70%": { transform: "translateY(10px)", opacity: 1 }, // Made it move up in a linear fashion
          "100%": { transform: "translateY(10px)", opacity: 1 }, // Made it move up in a linear fashion
        },
        moveAndSlide: {
          "0%": { transform: "translateX(0)", opacity: "1" }, // Start at the original position
          "25%": { transform: "translateX(100%)", opacity: "0" }, // Move to the right and disappear
          "75%": { transform: "translateX(-100%)", opacity: "0" }, // Reappear from the left and stay off-screen
          "100%": { transform: "translateX(0)", opacity: "1" }, // Move back to the original position and become visible
        },
        moveAndSlide3: {
          "0%": { transform: "translateX(0)", opacity: "1" }, // Start at the original position
          "25%": { transform: "translateX(100%)", opacity: "0" }, // Move to the right and disappear
          "75%": { transform: "translateX(-100%)", opacity: "0" }, // Reappear from the left and stay off-screen
          "100%": { transform: "translateX(0)", opacity: "1" }, // Move back to the original position and become visible
        },

        moveAndSlide2: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "25%": { transform: "translateY(100%)", opacity: "0" },
          "75%": { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }, // become visible
        },
        moveAndSlideicons: {
          "0%": { transform: "translateX(0)", opacity: "1" }, // Start at the original position
          "25%": { transform: "translateX(100%)", opacity: "0" }, // Move to the right and disappear
          "75%": { transform: "translateX(-100%)", opacity: "0" }, // Reappear from the left and stay off-screen
          "100%": { transform: "translateX(0)", opacity: "1" }, // Move back to the original position and become visible
        },
        "move-up-down2": {
          "0%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0)" },
        },
        bounceWave: {
          "0%, 50%": {
            transform: "translateY(0)",
            color: "#fbbf24", // Yellow color when bouncing (text-yellow-400)
          },
          "25%": {
            transform: "translateY(-10px)", // Upward motion
          },
          "100%": {
            transform: "translateY(0)",
            color: "#9ca3af", // Gray color when bounce completes (text-gray-400)
          },
        },
       
        bounceWave2: {
          "0%, 50%": {
            transform: "translateY(0)",
            color: "#fbbf24", // Yellow color when bouncing (text-yellow-400)
          },
          "25%": {
            transform: "translateY(-10px)", // Upward motion
          },
          "100%": {
            transform: "translateY(0)",
            color: "#9ca3af", // Gray color when bounce completes (text-gray-400)
          },
        },
      },

      backgroundImage: {
        "custom-pattren": "url('./pexels-felix-mittermeier-956999.jpg')",
      },
      screens: {
        md1: "930px",
        md2: "1010px",
        md3: "850px",
        md4: "645px",
        md5: "500px",
        md6: "400px",
        md7: "350px",
        md8: "1200px",
        md9: "700px",
        md10: "1110px",
        md11: "460px",
        md12: "890px",
        md13: "1250px",
        md14: "550px",
        md15: "430px",
        md16: "1325px",
        md17: "390px",
        md18: "1065px",
        md19: "332px",
        md20: "410px",
        md21: "1000px",
        md22: "1260px",
        mdnd: "1080px",
        mxxl: "1400px",
        mxl: "800px",
        mx2: "900px",
        mx3: "630px",
        ss1: "1201px",
        "ss6:": "700px",
        "ss7:": "830px",
        "ss8:": "1130px",
        "ss9:": "801px",
      },
      backgroundColor: {
        primarycolor: "#163653",
        secondarycolor: "#033154",
        servicecolor: "#84848C40",
        servicecolor2: "#f5c2f7de",
        servicecolor3: "#f7ccc27d",
        servicescolor4: "#f7ccc2cf",
        techcolor: "#0000FD12",
        servicecolortec: "#20202B26",
        skeltoncolor: "#77777736",
        boxserv: "#e2e6dc",
      },
      colors: {
        color1: "#163653",
        color2: "#0f406f",
        color3: "#000c160a",
        color4: "#f5c2f7de",
        color5: "#f7ccc27d",
        color6: "#f7ccc2cf",
        color7: "#02396f8f",
      },
    },
  },
  plugins: [],
};
