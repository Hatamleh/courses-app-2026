import { APP_NAME } from '@/constants';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col items-center justify-center space-y-3">
          {/* Main Copyright Text */}
          <div className="text-center">
            <p className="text-gray-300 text-sm font-medium">
              © {currentYear} {APP_NAME}. All rights reserved.
            </p>
          </div>
          
          {/* Usage Restriction Notice */}
          <div className="text-center max-w-2xl">
            <p className="text-gray-400 text-xs leading-relaxed">
              This application is exclusively designed for <span className="text-primary-400 font-semibold">QAcart courses</span> and educational purposes only.
            </p>
            <p className="text-gray-400 text-xs leading-relaxed mt-1">
              Unauthorized use, reproduction, or distribution is strictly prohibited without explicit written permission from QAcart.
            </p>
          </div>
          
          {/* QAcart Branding */}
          <div className="flex items-center space-x-2 pt-2 border-t border-gray-700 w-full justify-center">
            <img 
              src="/qacart-logo.svg" 
              alt="QAcart Logo" 
              className="w-5 h-5"
            />
            <span className="text-gray-300 text-sm font-semibold">QAcart</span>
            <span className="text-gray-500 text-xs">Educational Platform</span>
          </div>
          
          {/* Legal Notice */}
          <div className="text-center">
            <p className="text-gray-500 text-xs">
              For licensing inquiries or permission requests, please contact QAcart administration.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
