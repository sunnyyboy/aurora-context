const fs = require('fs');
const path = require('path');

const CONFLUENCE_FILE = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/confluence.md';
const OUT_FOLDER = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/extract 28';
const COMBINED_FILE = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/28-last.md';

const mappings = {
  28: "28-Environment-and-Product-Setup.md",
  29: "29-Engineering-Development.md",
  30: "30-QA-and-Testing.md",
  31: "31-Release-and-Deployment.md",
  32: "32-Security-Scalability-and-Cross-Product.md",
  33: "33-Support-and-Maintenance.md",
  34: "34-Engineering-Initiatives-and-Team.md",
  35: "35-AI-and-Automation-Tools.md"
};

try {
    if (!fs.existsSync(OUT_FOLDER)) {
        fs.mkdirSync(OUT_FOLDER, { recursive: true });
    }

    const rawContent = fs.readFileSync(CONFLUENCE_FILE, 'utf8');
    let combinedContent = [];
    
    for (const [sectionNumber, filename] of Object.entries(mappings)) {
        const startRegex = new RegExp(`^## ${sectionNumber}\\..*?$`, 'm');
        const startMatch = rawContent.match(startRegex);
        
        if (startMatch) {
            const startIndex = startMatch.index;
            const afterStart = rawContent.substring(startIndex);
            const sectionsAfterStr = afterStart.replace(startMatch[0], '');
            
            const nextSectionRegex = new RegExp(`^## \\d+\\..*?$`, 'm');
            const nextSectionMatch = sectionsAfterStr.match(nextSectionRegex);
            
            let endIndex;
            if (nextSectionMatch) {
                endIndex = startIndex + startMatch[0].length + nextSectionMatch.index;
            } else {
                endIndex = rawContent.length;
            }
            
            let sectionContent = rawContent.substring(startIndex, endIndex);
            sectionContent = sectionContent.replace(/[\r\n]+---[\r\n]+$/, '\n\n').trim();
            
            // Write individual file
            fs.writeFileSync(path.join(OUT_FOLDER, filename), sectionContent, 'utf8');
            console.log(`Extracted individual file: ${filename}`);
            
            combinedContent.push(sectionContent);
        } else {
            console.log(`Section ${sectionNumber} not found.`);
        }
    }
    
    // Write combined file
    if (combinedContent.length > 0) {
        fs.writeFileSync(COMBINED_FILE, combinedContent.join('\n\n---\n\n') + '\n', 'utf8');
        console.log(`Created combined file: 28-last.md`);
    }

} catch (e) {
    console.error("Error occurred: ", e);
}
