import os
source_file = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/confluence.md'
target_file = 'c:/Users/Sunny/Desktop/Sprout_Internship/Confluence/28-35/28-Environment-and-Product-Setup.md'

try:
    with open(source_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()
except UnicodeDecodeError:
    with open(source_file, 'r', encoding='utf-16') as f:
        lines = f.readlines()

content = lines[6090:6418]

# remove empty lines at the end if any, but keep ---
while content and content[-1].strip() == '':
    content.pop()

with open(target_file, 'w', encoding='utf-8') as f:
    f.writelines(content)

print(f"Successfully wrote {len(content)} lines to {target_file}")
