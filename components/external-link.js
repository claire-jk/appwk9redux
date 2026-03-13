import { Link } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';

export function ExternalLink({ href, ...rest }) {
  return (
    <Link
      target="_blank"
      {...rest}
      href={href}
      onPress={async (event) => {
        if (process.env.EXPO_OS !== 'web') {
          // 在手機端阻止預設行為，改用 App 內瀏覽器開啟
          event.preventDefault();
          await openBrowserAsync(href, {
            presentationStyle: 'automatic', // 修正：補上冒號與字串值
          });
        }
      }}
    />
  );
}