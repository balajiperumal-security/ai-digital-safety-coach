import {
  ThreatAnalysis,
  PasswordAnalysis,
  URLAnalysis,
  PrivacyResult,
  Activity,
  DetectionDetail,
} from './types';

export function generateSafetyScore(): number {
  return Math.floor(Math.random() * 30) + 70;
}

interface ThreatPattern {
  type: string;
  keywords: string[];
  severity: 'low' | 'medium' | 'high';
  description: string;
}

const threatPatterns: ThreatPattern[] = [
  {
    type: 'Fake Urgency Tactics',
    keywords: ['urgent', 'immediately', 'act now', 'limited time', 'expires', 'last chance', 'hurry', 'within 24 hours', 'before it\'s too late', 'time sensitive', 'expires today'],
    severity: 'high',
    description: 'Scammers create false urgency to bypass your critical thinking',
  },
  {
    type: 'Financial/Payment Requests',
    keywords: ['wire transfer', 'payment', 'credit card', 'bank account', 'money', 'payment method', 'invoice', 'send money', 'transfer funds', 'payment required', 'bank details', 'account number'],
    severity: 'high',
    description: 'Requests for money or financial information are major red flags',
  },
  {
    type: 'Personal Information Phishing',
    keywords: ['verify your account', 'confirm your identity', 'social security', 'password', 'pin', 'login credentials', 'update your info', 'verify now', 'account details', 'security check'],
    severity: 'high',
    description: 'Legitimate companies never ask for sensitive info via message',
  },
  {
    type: 'OTP/Verification Code Requests',
    keywords: ['otp', 'one time password', 'verification code', 'confirm code', 'security code', 'pin code', 'otp:', 'your code is', 'verification:', '2fa code'],
    severity: 'high',
    description: 'Never share OTPs or verification codes with anyone',
  },
  {
    type: 'Suspicious Links',
    keywords: ['click here', 'click below', 'tap here', 'follow this link', 'bit.ly', 'tinyurl', 'click the link', 'open link', 'verify here'],
    severity: 'medium',
    description: 'Links may lead to phishing sites that steal your information',
  },
  {
    type: 'Prize/Lottery Scams',
    keywords: ['you have won', 'congratulations', 'selected for', 'claim your prize', 'lottery', 'inheritance', 'winner', 'grand prize', 'cash prize', 'lucky winner'],
    severity: 'high',
    description: 'If you didn\'t enter a contest, you didn\'t win anything',
  },
  {
    type: 'Authority/Brand Impersonation',
    keywords: ['irs', 'government', 'police', 'legal action', 'arrest warrant', 'suspended account', 'amazon', 'paypal', 'apple', 'google', 'microsoft', 'bank'],
    severity: 'medium',
    description: 'Scammers impersonate trusted organizations to gain trust',
  },
  {
    type: 'Emotional Manipulation',
    keywords: ['family emergency', 'stranded', 'help me', 'in trouble', 'send money', 'i\'ve been robbed', 'stuck abroad', 'need help urgent'],
    severity: 'high',
    description: 'Scammers exploit emotions to bypass rational thinking',
  },
  {
    type: 'Account Suspension Threats',
    keywords: ['account suspended', 'account locked', 'unusual activity', 'security alert', 'verify now or', 'access denied', 'suspended due to', 'limited access'],
    severity: 'medium',
    description: 'Fear-based tactics to pressure you into clicking links',
  },
  {
    type: 'Grammar/Suspicious Language',
    keywords: ['dear customer', 'dear user', 'valued customer', 'dear account holder'],
    severity: 'low',
    description: 'Generic greetings and poor grammar often indicate scams',
  },
];

export function analyzeMessage(message: string): ThreatAnalysis {
  const lowerMessage = message.toLowerCase();
  const detectedThreats: ThreatAnalysis['threats'] = [];
  const recommendations: string[] = [];
  const detectionDetails: DetectionDetail[] = [];
  let riskScore = 0;

  // Analyze each threat pattern
  threatPatterns.forEach(threat => {
    const matches = threat.keywords.filter(keyword => lowerMessage.includes(keyword.toLowerCase()));
    if (matches.length > 0) {
      detectedThreats.push({
        type: threat.type,
        severity: threat.severity,
        description: threat.description,
        matchedKeywords: matches.slice(0, 3),
      });

      const severityWeight = { low: 5, medium: 15, high: 30 };
      riskScore += severityWeight[threat.severity];
    }
  });

  // Deep URL analysis
  const urlPattern = /https?:\/\/[^\s]+|www\.[^\s]+/gi;
  const urls = message.match(urlPattern);
  if (urls && urls.length > 0) {
    const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', '.xyz'];
    const urlShorteners = ['bit.ly', 'tinyurl', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly'];
    let hasSuspiciousURL = false;

    urls.forEach(url => {
      const lowerUrl = url.toLowerCase();
      if (urlShorteners.some(s => lowerUrl.includes(s))) {
        if (!detectedThreats.find(t => t.type === 'Suspicious Links')) {
          detectedThreats.push({
            type: 'Suspicious Links',
            severity: 'medium',
            description: 'URL shorteners hide the actual destination',
            matchedKeywords: [url.slice(0, 30) + '...'],
          });
          riskScore += 20;
        }
        hasSuspiciousURL = true;
      }
      if (suspiciousTLDs.some(tld => lowerUrl.includes(tld))) {
        detectedThreats.push({
          type: 'Suspicious Domain',
          severity: 'high',
          description: 'URL uses suspicious top-level domain often associated with scams',
          matchedKeywords: [url.slice(0, 30) + '...'],
        });
        riskScore += 25;
        hasSuspiciousURL = true;
      }
    });

    if (!hasSuspiciousURL) {
      detectedThreats.push({
        type: 'URL Present',
        severity: 'low',
        description: `${urls.length} link(s) found - always verify before clicking`,
        matchedKeywords: urls.slice(0, 2),
      });
      riskScore += 10;
    }

    detectionDetails.push({
      category: 'URL Analysis',
      detected: true,
      confidence: 85,
      indicators: urls.slice(0, 3),
    });
  }

  // Phone number detection
  const phonePattern = /\+?\d{1,3}[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}|\d{10,}/g;
  const phones = message.match(phonePattern);
  if (phones) {
    detectedThreats.push({
      type: 'Phone Number',
      severity: 'low',
      description: 'Contains phone number - verify through official channels',
      matchedKeywords: phones.slice(0, 2),
    });
    riskScore += 5;

    detectionDetails.push({
      category: 'Contact Information',
      detected: true,
      confidence: 70,
      indicators: ['Phone number detected'],
    });
  }

  // Email pattern detection
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = message.match(emailPattern);
  if (emails) {
    const suspiciousEmails = emails.filter(e =>
      !e.toLowerCase().includes('@gmail.com') &&
      !e.toLowerCase().includes('@yahoo.com') &&
      !e.toLowerCase().includes('@hotmail.com') &&
      !e.toLowerCase().includes('@outlook.com')
    );
    if (suspiciousEmails.length > 0) {
      detectionDetails.push({
        category: 'Email Analysis',
        detected: true,
        confidence: 60,
        indicators: ['Non-standard email domains detected'],
      });
    }
  }

  // Generate detection details for each category
  if (detectedThreats.find(t => t.type.includes('Urgency'))) {
    detectionDetails.push({
      category: 'Urgency Detection',
      detected: true,
      confidence: 90,
      indicators: ['Pressure tactics found', 'Time-limited offers'],
    });
  }

  if (detectedThreats.find(t => t.type.includes('Phishing') || t.type.includes('Personal'))) {
    detectionDetails.push({
      category: 'Phishing Indicators',
      detected: true,
      confidence: 85,
      indicators: ['Data collection attempts', 'Account verification requests'],
    });
  }

  if (detectedThreats.find(t => t.type.includes('Financial') || t.type.includes('OTP'))) {
    detectionDetails.push({
      category: 'Financial Risk',
      detected: true,
      confidence: 95,
      indicators: ['Money requests', 'Payment demands'],
    });
  }

  // Base risk score
  if (riskScore === 0) {
    riskScore = 5;
  }

  riskScore = Math.min(100, riskScore);

  // Determine risk level
  let riskLevel: ThreatAnalysis['riskLevel'];
  if (riskScore >= 70) riskLevel = 'critical';
  else if (riskScore >= 50) riskLevel = 'high';
  else if (riskScore >= 30) riskLevel = 'medium';
  else if (riskScore >= 15) riskLevel = 'low';
  else riskLevel = 'safe';

  // Generate recommendations
  recommendations.push(...generateRecommendations(detectedThreats, riskLevel));

  return {
    riskScore,
    riskLevel,
    threats: detectedThreats,
    summary: getThreatSummary(detectedThreats, riskLevel),
    recommendations,
    analyzedAt: new Date(),
    messageLength: message.length,
    detectionDetails,
  };
}

function generateRecommendations(threats: ThreatAnalysis['threats'], level: ThreatAnalysis['riskLevel']): string[] {
  const recommendations: string[] = [];

  if (level === 'critical' || level === 'high') {
    recommendations.push('Do NOT click any links or download attachments');
    recommendations.push('Do NOT reply to this message');
    recommendations.push('Block the sender and report as spam');
  }

  if (threats.find(t => t.type.includes('Urgency'))) {
    recommendations.push('Take time to think - real emergencies can wait 10 minutes for verification');
  }

  if (threats.find(t => t.type.includes('Financial') || t.type.includes('OTP'))) {
    recommendations.push('Contact the organization directly using official numbers from their website');
    recommendations.push('Never share OTPs, passwords, or banking details via message');
  }

  if (threats.find(t => t.type.includes('Phishing') || t.type.includes('Personal'))) {
    recommendations.push('Log into your account directly by typing the official URL');
    recommendations.push('Check the sender\'s email/number for inconsistencies');
  }

  if (threats.find(t => t.type.includes('Suspicious Links'))) {
    recommendations.push('Hover over links without clicking to preview the actual URL');
    recommendations.push('Use a URL scanner like VirusTotal if unsure');
  }

  if (threats.find(t => t.type.includes('Authority'))) {
    recommendations.push('Verify claims by contacting the organization through official channels');
    recommendations.push('Government agencies never demand payment via gift cards or wire transfers');
  }

  if (threats.find(t => t.type.includes('Prize'))) {
    recommendations.push('If you didn\'t enter a contest, you didn\'t win - delete the message');
  }

  if (level === 'medium') {
    recommendations.push('Research the sender independently before taking any action');
    recommendations.push('Look up the message content online - many scams are widely reported');
  }

  if (level === 'low' || level === 'safe') {
    recommendations.push('Continue to be vigilant with all unsolicited messages');
  }

  return recommendations;
}

function getThreatSummary(threats: ThreatAnalysis['threats'], level: ThreatAnalysis['riskLevel']): string {
  const summaries: Record<ThreatAnalysis['riskLevel'], string> = {
    critical: 'DANGER: This message shows multiple indicators of a scam. Do not interact with it in any way. Delete and report.',
    high: 'WARNING: High-risk scam indicators detected. This is likely fraudulent. Do not respond or click links.',
    medium: 'CAUTION: Suspicious elements detected. Verify through official channels before taking any action.',
    low: 'ATTENTION: Minor concerns found. Proceed with caution and verify if the sender is known to you.',
    safe: 'No significant threats detected. Continue to stay vigilant with unsolicited messages.',
  };

  if (threats.length === 0) {
    return 'This message appears clean, but always trust your instincts. If something feels wrong, it probably is.';
  }

  return summaries[level];
}

export function analyzePassword(password: string): PasswordAnalysis {
  const length = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[^A-Za-z0-9]/.test(password);

  let score = 0;
  const suggestions: string[] = [];

  if (length >= 8) score += 20;
  else suggestions.push('Use at least 8 characters');

  if (length >= 12) score += 10;
  else if (length >= 8) suggestions.push('Consider using 12+ characters for better security');

  if (hasUppercase) score += 15;
  else suggestions.push('Add uppercase letters');

  if (hasLowercase) score += 15;
  else suggestions.push('Add lowercase letters');

  if (hasNumbers) score += 15;
  else suggestions.push('Add numbers');

  if (hasSymbols) score += 15;
  else suggestions.push('Add special characters (!@#$%^&*)');

  const variety = [hasUppercase, hasLowercase, hasNumbers, hasSymbols].filter(Boolean).length;
  if (length >= 8 && variety < 4) {
    suggestions.push('Mix different character types for stronger security');
  }

  const commonPatterns = ['password', '123456', 'qwerty', 'admin', 'letmein'];
  if (commonPatterns.some(p => password.toLowerCase().includes(p))) {
    score -= 20;
    suggestions.push('Avoid common words or patterns');
  }

  score = Math.max(0, Math.min(100, score));

  let strength: PasswordAnalysis['strength'];
  if (score >= 90) strength = 'excellent';
  else if (score >= 75) strength = 'strong';
  else if (score >= 50) strength = 'good';
  else if (score >= 25) strength = 'fair';
  else strength = 'weak';

  const timeToCrack = estimateCrackTime(score, length, variety);

  return {
    score,
    strength,
    length,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSymbols,
    suggestions,
    timeToCrack,
  };
}

function estimateCrackTime(score: number, length: number, variety: number): string {
  if (score <= 20) return 'Instantly';
  if (score <= 40) return 'Minutes to hours';
  if (score <= 60) return 'Days to weeks';
  if (score <= 75) return 'Months to years';
  if (score <= 90) return 'Centuries';
  return 'Millennia';
}

export function analyzeURL(url: string): URLAnalysis {
  const issues: string[] = [];
  const recommendations: string[] = [];
  let riskScore = 0;

  const hasHTTPS = url.toLowerCase().startsWith('https://');
  if (!hasHTTPS) {
    issues.push('No HTTPS encryption - connection is not secure');
    recommendations.push('Only visit sites with HTTPS encryption');
    riskScore += 30;
  }

  try {
    const parsed = new URL(url);
    const domain = parsed.hostname;

    const suspiciousDomains = ['bit.ly', 'tinyurl', 'goo.gl', 'ow.ly', 'is.gd'];
    if (suspiciousDomains.some(d => domain.includes(d))) {
      issues.push('URL shortener detected - destination is hidden');
      recommendations.push('Use URL expander services to check destination');
      riskScore += 25;
    }

    if (domain.includes('-') && /\d/.test(domain)) {
      issues.push('Domain mimics legitimate site with numbers/dashes');
      riskScore += 20;
    }

    if (domain.length > 30) {
      issues.push('Unusually long domain name');
      riskScore += 10;
    }

    const tld = domain.split('.').pop();
    const riskyTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq'];
    if (riskyTLDs.some(t => domain.endsWith(t))) {
      issues.push('Free or suspicious TLD');
      riskScore += 20;
    }

    const legitDomains = ['google', 'microsoft', 'apple', 'amazon', 'facebook', 'paypal'];
    legitDomains.forEach(brand => {
      if (domain.includes(brand) && !domain.endsWith(`${brand}.com`)) {
        const legitPatterns = [`${brand}.com`, `www.${brand}.com`];
        if (!legitPatterns.includes(domain)) {
          issues.push(`Possible ${brand} impersonation`);
          riskScore += 30;
        }
      }
    });

    return {
      url,
      isSafe: riskScore < 30,
      riskScore: Math.min(100, riskScore),
      hasHTTPS,
      domain,
      issues,
      recommendations,
    };
  } catch {
    issues.push('Invalid URL format');
    return {
      url,
      isSafe: false,
      riskScore: 100,
      hasHTTPS: false,
      domain: 'Invalid',
      issues,
      recommendations: ['Enter a valid URL'],
    };
  }
}

export function getDailyTip(): string {
  const tips = [
    'Use a unique password for every account. Password managers can help you keep track.',
    'Enable two-factor authentication (2FA) wherever available.',
    'Be wary of urgent messages asking for personal information or money transfers.',
    'Keep your software and operating system updated to patch security vulnerabilities.',
    'Verify sender identity before clicking links in emails or messages.',
    'Use a VPN when connecting to public Wi-Fi networks.',
    'Regularly check your accounts for suspicious activity.',
    'Back up your important data regularly and store copies securely.',
    'Be cautious of deals that seem too good to be true - they often are.',
    'Review app permissions and revoke access you no longer need.',
    'Use strong, unique security questions that can\'t be easily guessed.',
    'Encrypt sensitive files before sharing or storing them in the cloud.',
    'Check URLs carefully before entering credentials - look for typos.',
    'Report phishing attempts to help protect others.',
    'Log out of accounts when using shared or public devices.',
  ];

  const today = new Date().getDate();
  return tips[today % tips.length];
}

export function generateRecentActivity(): Activity[] {
  return [
    {
      id: '1',
      type: 'scan',
      title: 'Message Scanned',
      description: 'Analyzed suspicious SMS for threats',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      risk: 'medium',
    },
    {
      id: '2',
      type: 'password',
      title: 'Password Check',
      description: 'Password strength improved from weak to strong',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    },
    {
      id: '3',
      type: 'url',
      title: 'URL Analyzed',
      description: 'Verified URL safety for banking site',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      risk: 'low',
    },
    {
      id: '4',
      type: 'privacy',
      title: 'Privacy Checkup Completed',
      description: 'Privacy score updated to 78/100',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    },
    {
      id: '5',
      type: 'tip',
      title: 'Daily Tip Read',
      description: 'Learned about two-factor authentication',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    },
  ];
}

export function getAIResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('password')) {
    return 'Strong passwords should be at least 12 characters long, include uppercase, lowercase, numbers, and symbols. Avoid personal information and common words. Consider using a password manager to generate and store unique passwords for each account.';
  }

  if (lowerMessage.includes('phishing') || lowerMessage.includes('scam')) {
    return 'Phishing attempts often use urgency, impersonate trusted entities, and include suspicious links. Always verify the sender through official channels, hover over links to check destinations, and never share personal information via unsolicited messages.';
  }

  if (lowerMessage.includes('vpn')) {
    return 'A VPN encrypts your internet traffic and masks your IP address, making it essential for public Wi-Fi use. While it adds privacy, remember that VPN providers can see your traffic, so choose reputable services with no-log policies.';
  }

  if (lowerMessage.includes('2fa') || lowerMessage.includes('two-factor') || lowerMessage.includes('two factor')) {
    return 'Two-factor authentication adds a second layer of security beyond passwords. Use authenticator apps (like Google Authenticator) rather than SMS when possible, as they are more secure against SIM swapping attacks.';
  }

  if (lowerMessage.includes('malware') || lowerMessage.includes('virus')) {
    return 'Protect against malware by: keeping software updated, only downloading from official sources, using reputable antivirus software, being cautious of email attachments, and avoiding sketchy websites.';
  }

  if (lowerMessage.includes('privacy') || lowerMessage.includes('data')) {
    return 'Enhance your privacy by: using privacy-focused browsers, adjusting social media settings, using encrypted messaging apps, being mindful of what you share online, and regularly reviewing app permissions.';
  }

  if (lowerMessage.includes('public wifi') || lowerMessage.includes('public wi-fi')) {
    return 'Public Wi-Fi risks include man-in-the-middle attacks and data interception. Always use a VPN on public networks, avoid accessing sensitive accounts, verify network legitimacy, and disable auto-connect features.';
  }

  return 'I can help you with cybersecurity topics like passwords, phishing, privacy, malware protection, VPNs, and safe browsing practices. What specific security concern would you like to learn more about?';
}
