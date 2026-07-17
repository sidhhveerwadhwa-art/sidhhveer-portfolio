from PIL import Image

def remove_bg(inp, outp):
    try:
        img = Image.open(inp).convert('RGBA')
        data = img.getdata()
        new_data = []
        for item in data:
            # Change all white (also shades of white)
            # to transparent
            if item[0] > 200 and item[1] > 200 and item[2] > 200:
                new_data.append((255, 255, 255, 0))
            else:
                new_data.append(item)
        img.putdata(new_data)
        img.save(outp, 'PNG')
    except Exception as e:
        print(f"Failed to process {inp}: {e}")

remove_bg(r'C:\Users\sidhv\.gemini\antigravity\brain\98bcd00e-1fee-4298-9644-b9650d0d0672\.user_uploaded\media__1784285656460.jpg', 'unilever-logo.png')
remove_bg(r'C:\Users\sidhv\.gemini\antigravity\brain\98bcd00e-1fee-4298-9644-b9650d0d0672\.user_uploaded\media__1784286771644.jpg', 'jhc-logo.png')
