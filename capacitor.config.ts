import fs from 'fs';
import path from 'path';

const baseDir = 'node_modules/@capacitor';

if (fs.existsSync(baseDir)) {
  const plugins = fs.readdirSync(baseDir);
  let patchedCount = 0;

  plugins.forEach(plugin => {
    const filePath = path.join(baseDir, plugin, 'android', 'build.gradle');
    if (fs.existsSync(filePath)) {
      let content = fs.readFileSync(filePath, 'utf8');
      // Kiểm tra nếu file có gọi hàm kotlin() mà chưa khai báo plugin Kotlin
      if (content.includes('kotlin()') && !content.includes('org.jetbrains.kotlin.android')) {
        const newContent = `apply plugin: 'org.jetbrains.kotlin.android'\n` + content;
        fs.writeFileSync(filePath, newContent);
        console.log(`✅ Đã tự động vá lỗi Kotlin cho: @capacitor/${plugin}`);
        patchedCount++;
      }
    }
  });

  if (patchedCount === 0) {
    console.log('ℹ️ Không có plugin Capacitor nào cần vá lỗi.');
  } else {
    console.log(`🎉 Đã vá thành công ${patchedCount} plugin.`);
  }
} else {
  console.error('❌ Không tìm thấy thư mục node_modules/@capacitor');
  process.exit(1); // Báo lỗi nếu không tìm thấy thư mục
}
