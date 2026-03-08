function Footer() {
  return (
<footer className="py-8 mt-auto bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm sm:text-base">
          Website được tạo bởi 
          <span className="font-semibold text-gray-600 ml-1">Nguyên & Bảo</span>
        </p>
        <div className="mt-2 text-xs text-gray-500">
          © {new Date().getFullYear()} All Rights Reserved - phiên bản v0.1
        </div>
      </div>
    </footer>
  );
};

export default Footer;