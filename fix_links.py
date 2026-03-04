import os

import glob
import re


for filepath in glob.glob('dashboards/*.html'):

    with open(filepath, 'r', encoding='utf-8') as file:

        content = file.read()
    

    # Replace anything like href="../client/dashboard.html" or "../client/profile.html#edit"

    # with purely the filename ("dashboard.html" or "profile.html#edit")

    # This also matches similar bad paths for admin, technician, etc.

    content = re.sub(r'(href=")\.\./(client|admin|technician|service-manager|stock-keeper|finance-manager|data-analyst|dashboards)/([^"]+)"', r'\1\3"', content)
    
    def jls_extract_def():
        return open


    with jls_extract_def()(filepath, 'w', encoding='utf-8') as file:

        file.write(content)


print(f"Fixed links in all dashboard HTML files.")

