# Code Citations

## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Cr
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C
```


## License: unknown
https://github.com/IlyaSmagin/tg-podcast/blob/ed3c3b607551e0f2dac4dbaf3c6a2cc1cf443eb1/styles/globals.css

```
# Solution

I'll refine the `AtmosphericBackground.jsx` component to implement a proper light-mode atmospheric system with soft lavender dawn tones while preserving all dark mode behavior and animation logic.

## Step-by-step approach:

1. Add light/dark mode detection using Tailwind's `dark:` prefix pattern
2. Create separate gradient systems for light and dark modes
3. Implement light mode palette: soft lavender (#f6f3ff, #ede9fe, #e9e5ff) with reduced saturation
4. Adjust animated blob opacity and blur for light mode (40% reduction)
5. Reduce grain opacity from 3% to 2% in light mode
6. Maintain all variant logic with appropriate light-mode color mapping
7. Preserve all animations, performance optimizations, and accessibility features

---

## File Changes

### c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx

Update the atmospheric background system to implement proper light mode with soft lavender dawn aesthetics while preserving all dark mode styling and animation behavior.

````jsx
// filepath: c:\Users\dhruv.jain\Desktop\soulsync\soulsync\src\components\AtmosphericBackground.jsx
import React from 'react';

const AtmosphericBackground = ({ variant = 'default' }) => {
  // Variant configuration maps
  const variantConfig = {
    // DARK MODE VARIANTS
    dark: {
      warm: {
        primary: 'from-rose-950/40 via-violet-950/30',
        secondary: 'from-amber-900/20 via-rose-900/15',
        blob1: 'bg-rose-600/15',
        blob2: 'bg-amber-500/10',
        blob3: 'bg-violet-600/12'
      },
      intimate: {
        primary: 'from-violet-950/50 via-fuchsia-950/35',
        secondary: 'from-purple-900/25 via-pink-900/20',
        blob1: 'bg-violet-600/18',
        blob2: 'bg-fuchsia-500/12',
        blob3: 'bg-purple-600/15'
      },
      open: {
        primary: 'from-cyan-950/35 via-blue-950/25',
        secondary: 'from-teal-900/20 via-cyan-900/15',
        blob1: 'bg-cyan-500/12',
        blob2: 'bg-blue-500/10',
        blob3: 'bg-teal-500/11'
      },
      rich: {
        primary: 'from-indigo-950/50 via-purple-950/40',
        secondary: 'from-violet-900/30 via-indigo-900/25',
        blob1: 'bg-indigo-600/20',
        blob2: 'bg-purple-500/15',
        blob3: 'bg-violet-600/18'
      },
      default: {
        primary: 'from-violet-950/40 via-indigo-950/30',
        secondary: 'from-purple-900/20 via-violet-900/15',
        blob1: 'bg-violet-600/15',
        blob2: 'bg-indigo-500/12',
        blob3: 'bg-purple-600/14'
      }
    },
    // LIGHT MODE VARIANTS - Soft Lavender Dawn System
    light: {
      warm: {
        primary: 'from-violet-100/80 via-purple-50/60',
        secondary: 'from-pink-100/50 via-violet-100/40',
        blob1: 'bg-violet-300/25',
        blob2: 'bg-pink-200/20',
        blob3: 'bg-purple-300/22'
      },
      intimate: {
        primary: 'from-purple-100/85 via-violet-100/65',
        secondary: 'from-fuchsia-100/50 via-purple-100/45',
        blob1: 'bg-purple-300/28',
        blob2: 'bg-violet-300/24',
        blob3: 'bg-fuchsia-200/22'
      },
      open: {
        primary: 'from-violet-50/70 via-purple-50/50',
        secondary: 'from-blue-50/45 via-violet-50/35',
        blob1: 'bg-violet-200/20',
        blob2: 'bg-blue-100/18',
        blob3: 'bg-purple-200/19'
      },
      rich: {
        primary: 'from-violet-200/90 via-purple-100/70',
        secondary: 'from-indigo-100/55 via-violet-100/50',
        blob1: 'bg-violet-400/30',
        blob2: 'bg-purple-300/26',
        blob3: 'bg-indigo-300/25'
      },
      default: {
        primary: 'from-violet-100/75 via-purple-50/55',
        secondary: 'from-lavender-100/45 via-violet-100/40',
        blob1: 'bg-violet-300/23',
        blob2: 'bg-purple-200/20',
        blob3: 'bg-violet-300/21'
      }
    }
  };

  // Get current variant config for both modes
  const darkConfig = variantConfig.dark[variant] || variantConfig.dark.default;
  const lightConfig = variantConfig.light[variant] || variantConfig.light.default;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* ========== DARK MODE ATMOSPHERIC SYSTEM ========== */}
      <div className="dark:block hidden absolute inset-0">
        {/* Deep Base Layer - Dark Mode */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950" />
        
        {/* Primary Radial Gradient - Dark Mode */}
        <div className={`absolute inset-0 bg-gradient-radial ${darkConfig.primary} to-transparent opacity-60`} />
        
        {/* Secondary Asymmetric Gradient - Dark Mode */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${darkConfig.secondary} to-transparent opacity-40`} />
        
        {/* Animated Glowing Orbs - Dark Mode */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${darkConfig.blob1} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${darkConfig.blob2} rounded-full blur-3xl animate-float-slower opacity-100`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${darkConfig.blob3} rounded-full blur-3xl animate-float-slow opacity-100`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Dark Mode */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px'
          }}
        />
      </div>

      {/* ========== LIGHT MODE ATMOSPHERIC SYSTEM - Soft Lavender Dawn ========== */}
      <div className="dark:hidden block absolute inset-0">
        {/* Deep Base Layer - Light Mode - Soft Lavender */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-lavender-50" style={{ backgroundColor: '#f6f3ff' }} />
        
        {/* Primary Radial Gradient - Light Mode - Warm Lavender Glow */}
        <div className={`absolute inset-0 bg-gradient-radial ${lightConfig.primary} to-transparent opacity-50`} />
        
        {/* Secondary Asymmetric Gradient - Light Mode - Softer Accent */}
        <div className={`absolute top-0 right-0 w-[70%] h-[60%] bg-gradient-radial ${lightConfig.secondary} to-transparent opacity-35`} />
        
        {/* Animated Glowing Orbs - Light Mode - Reduced Opacity & Blur */}
        <div 
          className={`absolute top-[10%] left-[15%] w-96 h-96 ${lightConfig.blob1} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute bottom-[15%] right-[20%] w-[30rem] h-[30rem] ${lightConfig.blob2} rounded-full blur-2xl animate-float-slower opacity-60`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute top-[50%] left-[50%] w-80 h-80 ${lightConfig.blob3} rounded-full blur-2xl animate-float-slow opacity-60`}
          style={{ animationDelay: '4s' }}
        />
        
        {/* Grain Texture Overlay - Light Mode - Reduced Opacity */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat
```

