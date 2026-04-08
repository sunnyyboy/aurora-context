const fs = require('fs');
const path = require('path');

const CONFLUENCE_FILE = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/confluence.md';
const AGILE_FOLDER = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/agile/agile';

const mapping = {
  "28-jira-and-ticket-management.md": [26],
  "29-agile-delivery-leadership.md": [27],
  "30-environment-and-product-setup.md": [28],
  "31-engineering-development.md": [29],
  "32-qa-and-testing.md": [30],
  "33-release-and-deployment.md": [31],
  "34-security-scalability-and-cross-product.md": [32],
  "35-operations-and-communication.md": [33, 34],
  "36-automation-n8n-tools.md": [35]
};

try {
    const rawContent = fs.readFileSync(CONFLUENCE_FILE, 'utf8');
    
    for (const [filename, sectionNumbers] of Object.entries(mapping)) {
        let fullExtractedContent = [];
        
        for (const sectionNumber of sectionNumbers) {
            // Find start of section: e.g., "## 26. "
            const startRegex = new RegExp(`^## ${sectionNumber}\\..*?$`, 'm');
            const endRegex = new RegExp('^---$', 'm'); // Ends at the next '---'
            
            const startMatch = rawContent.match(startRegex);
            if (startMatch) {
                const startIndex = startMatch.index;
                const afterStart = rawContent.substring(startIndex);
                
                // Let's find the FIRST '---' that occurs after some blank lines, or the next '## '
                // Actually, looking at confluence.md, there's a '---' separating every section.
                const sectionsAfterStr = afterStart.replace(startMatch[0], ''); // remove the header line itself to find the next section or line
                
                // We shouldn't stop at the first '---' if it's part of a table. Let's just find the next "## " or end of file.
                // Wait, some inner sections have '---' for horizontal rule. The best way is to find the next section "## \d+\."
                const nextSectionRegex = new RegExp(`^## \\d+\\..*?$`, 'm');
                const nextSectionMatch = sectionsAfterStr.match(nextSectionRegex);
                
                let endIndex;
                if (nextSectionMatch) {
                    endIndex = startIndex + startMatch[0].length + nextSectionMatch.index;
                } else {
                    endIndex = rawContent.length;
                }
                
                let sectionContent = rawContent.substring(startIndex, endIndex);
                
                // Usually sections in confluence.md have a trailing `---` at the end just before the next section
                // We should remove trailing "---" if we find it at the end of sectionContent
                sectionContent = sectionContent.replace(/[\r\n]+---[\r\n]+$/, '\n\n');
                
                fullExtractedContent.push(sectionContent.trim());
            } else {
                console.log(`Could not find section ${sectionNumber} for file ${filename}`);
            }
        }
        
        if (fullExtractedContent.length > 0) {
            const finalContent = fullExtractedContent.join('\n\n---\n\n') + '\n';
            const destPath = path.join(AGILE_FOLDER, filename);
            fs.writeFileSync(destPath, finalContent, 'utf8');
            console.log(`Updated ${filename}`);
        }
    }
} catch (e) {
    console.error("Error occurred: ", e);
}
