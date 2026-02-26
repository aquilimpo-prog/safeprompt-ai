
export type FindingType = 'PII' | 'SECRET' | 'RESTRICTED';

export interface ScanFinding {
    type: FindingType;
    label: string;
    value: string;
    index: number;
}

export class Scanner {
    private static patterns = [
        // SSN (USA): ###-##-####
        { label: 'SSN', regex: /\b\d{3}-\d{2}-\d{4}\b/g, type: 'PII' as FindingType },
        // Credit Card (Generic)
        { label: 'Credit Card', regex: /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|6(?:011|5[0-9]{2})[0-9]{12}|(?:2131|1800|35\d{3})\d{11})\b/g, type: 'PII' as FindingType },
        // Email
        { label: 'Email', regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, type: 'PII' as FindingType },
        // Phone Number (USA): (###) ###-#### or ###-###-####
        { label: 'Phone Number', regex: /\b(?:\+?1[-. ]?)?\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})\b/g, type: 'PII' as FindingType },

        // OpenAI API Key: sk-...
        { label: 'OpenAI API Key', regex: /\bsk-[a-zA-Z0-9]{20}T3BlbkFJ[a-zA-Z0-9]{20}\b/g, type: 'SECRET' as FindingType },
        // AWS Access Key ID: AKIA...
        { label: 'AWS Access Key', regex: /\bAKIA[0-9A-Z]{16}\b/g, type: 'SECRET' as FindingType },
        // Generic API Key / Token (Entropy based detection could be better, but regex for now)
        { label: 'Possible API Key', regex: /\b[a-zA-Z0-9]{32,64}\b/g, type: 'SECRET' as FindingType },
    ];

    static scan(text: string): ScanFinding[] {
        const findings: ScanFinding[] = [];

        for (const pattern of this.patterns) {
            let match;
            // Reset lastIndex for global regex
            pattern.regex.lastIndex = 0;
            while ((match = pattern.regex.exec(text)) !== null) {
                findings.push({
                    type: pattern.type,
                    label: pattern.label,
                    value: match[0],
                    index: match.index,
                });
            }
        }

        return findings.sort((a, b) => a.index - b.index);
    }

    static mask(text: string, findings: ScanFinding[]): string {
        let maskedText = text;
        // Sort descending to avoid index shifting during replacement
        const sortedFindings = [...findings].sort((a, b) => b.index - a.index);

        for (const finding of sortedFindings) {
            const replacement = `[REDACTED ${finding.label.toUpperCase()}]`;
            maskedText = maskedText.substring(0, finding.index) +
                replacement +
                maskedText.substring(finding.index + finding.value.length);
        }

        return maskedText;
    }
}
