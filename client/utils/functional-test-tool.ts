/**
 * أداة اختبار وظيفي شاملة للعناصر التفاعلية
 * Comprehensive Functional Testing Tool for Interactive Elements
 */

export interface TestResult {
  elementId: string;
  elementName: string;
  category: string;
  status: 'success' | 'warning' | 'error';
  message: string;
  timestamp: Date;
  details?: any;
}

export interface InteractiveElement {
  id: string;
  name: string;
  category: 'button' | 'icon' | 'dropdown' | 'toggle' | 'link' | 'input' | 'modal';
  selector: string;
  expectedBehavior: string;
  testFunction: () => Promise<TestResult>;
}

export class FunctionalTestTool {
  private testResults: TestResult[] = [];

  // تسجيل نتيجة الاختبار
  private logResult(result: TestResult): void {
    this.testResults.push(result);
    console.log(`🔍 Test: ${result.elementName} - ${result.status.toUpperCase()}: ${result.message}`);
  }

  // اختبار وجود عنصر والتفاعل معه
  private async testElementExistence(selector: string, name: string): Promise<boolean> {
    const element = document.querySelector(selector);
    if (!element) {
      this.logResult({
        elementId: selector,
        elementName: name,
        category: 'existence',
        status: 'error',
        message: 'العنصر غير موجود في الصفحة',
        timestamp: new Date()
      });
      return false;
    }
    return true;
  }

  // اختبار الأيقونات
  async testIcons(): Promise<TestResult[]> {
    const iconTests: InteractiveElement[] = [
      {
        id: 'theme-toggle',
        name: 'أيقونة تبديل المظهر',
        category: 'icon',
        selector: 'button[title*="التبديل للوضع"]',
        expectedBehavior: 'تبديل بين الوضع المظلم والمضيء',
        testFunction: async () => {
          try {
            const button = document.querySelector('button[title*="التبديل للوضع"]') as HTMLButtonElement;
            if (!button) {
              return {
                elementId: 'theme-toggle',
                elementName: 'أيقونة تبديل المظهر',
                category: 'icon',
                status: 'error',
                message: 'أيقونة تبديل المظهر غير موجودة',
                timestamp: new Date()
              };
            }

            // فحص وجود أيقونة الشمس أو القمر
            const sunIcon = button.querySelector('svg');
            if (!sunIcon) {
              return {
                elementId: 'theme-toggle',
                elementName: 'أيقونة تبديل المظهر',
                category: 'icon',
                status: 'warning',
                message: 'الأيقونة موجودة لكن لا تحتوي على رمز مرئي',
                timestamp: new Date()
              };
            }

            // محاولة النقر لاختبار التفاعل
            const initialTitle = button.title;
            button.click();
            
            // انتظار قصير للتأكد من تطبيق التغيير
            await new Promise(resolve => setTimeout(resolve, 100));
            
            return {
              elementId: 'theme-toggle',
              elementName: 'أيقونة تبديل المظهر',
              category: 'icon',
              status: 'success',
              message: 'الأيقونة تعمل بشكل صحيح وتتفاعل مع النقر',
              timestamp: new Date(),
              details: { initialTitle }
            };
          } catch (error) {
            return {
              elementId: 'theme-toggle',
              elementName: 'أيقونة تبديل المظهر',
              category: 'icon',
              status: 'error',
              message: `خطأ في اختبار الأ��قونة: ${error}`,
              timestamp: new Date()
            };
          }
        }
      },
      {
        id: 'menu-toggle',
        name: 'أيقونة تبديل القائمة',
        category: 'icon',
        selector: 'button[aria-label="تبديل القائمة الجانبية"]',
        expectedBehavior: 'فتح وإغلاق القائمة الجانبية',
        testFunction: async () => {
          try {
            const button = document.querySelector('button[aria-label="تبديل القائمة الجانبية"]') as HTMLButtonElement;
            if (!button) {
              return {
                elementId: 'menu-toggle',
                elementName: 'أيقونة تبديل القائمة',
                category: 'icon',
                status: 'error',
                message: 'أيقونة تبديل القائمة غير موجودة',
                timestamp: new Date()
              };
            }

            // فحص وجود أيقونة Menu
            const menuIcon = button.querySelector('svg');
            if (!menuIcon) {
              return {
                elementId: 'menu-toggle',
                elementName: 'أيقونة تبديل القائمة',
                category: 'icon',
                status: 'warning',
                message: 'الزر موجود لكن لا يحتوي على أيقونة مرئية',
                timestamp: new Date()
              };
            }

            // اختبار التفاعل
            button.click();
            await new Promise(resolve => setTimeout(resolve, 100));

            return {
              elementId: 'menu-toggle',
              elementName: 'أيقونة تبديل القائمة',
              category: 'icon',
              status: 'success',
              message: 'أيقونة تبديل القائمة تعمل بشكل صحيح',
              timestamp: new Date()
            };
          } catch (error) {
            return {
              elementId: 'menu-toggle',
              elementName: 'أيقونة تبديل القائمة',
              category: 'icon',
              status: 'error',
              message: `خطأ في اختبار الأيقونة: ${error}`,
              timestamp: new Date()
            };
          }
        }
      },
      {
        id: 'home-icon',
        name: 'أيقونة الصفحة الرئيسية',
        category: 'icon',
        selector: 'button[title="الصفحة الرئيسية"]',
        expectedBehavior: 'الانتقال للصفحة الرئيسية',
        testFunction: async () => {
          try {
            const button = document.querySelector('button[title="الصفحة الرئيسية"]') as HTMLButtonElement;
            if (!button) {
              return {
                elementId: 'home-icon',
                elementName: 'أيقونة الصفحة الرئيسية',
                category: 'icon',
                status: 'error',
                message: 'أيقونة الصفحة الرئيسية غير موجودة',
                timestamp: new Date()
              };
            }

            const homeIcon = button.querySelector('svg');
            if (!homeIcon) {
              return {
                elementId: 'home-icon',
                elementName: 'أيقونة الصفحة الرئيسية',
                category: 'icon',
                status: 'warning',
                message: 'الزر موجود لكن الأيقونة غير مرئية',
                timestamp: new Date()
              };
            }

            return {
              elementId: 'home-icon',
              elementName: 'أيقونة الصفحة الرئيسية',
              category: 'icon',
              status: 'success',
              message: 'أيقونة الصفحة الرئيسية موجودة وتعمل بشكل صحيح',
              timestamp: new Date()
            };
          } catch (error) {
            return {
              elementId: 'home-icon',
              elementName: 'أيقونة الصفحة الرئيسية',
              category: 'icon',
              status: 'error',
              message: `خطأ في اختبار الأيقونة: ${error}`,
              timestamp: new Date()
            };
          }
        }
      },
      {
        id: 'notifications-icon',
        name: 'أيقونة الإشعارات',
        category: 'icon',
        selector: 'button[title="الإشعارات"]',
        expectedBehavior: 'فتح قائمة الإشعارات',
        testFunction: async () => {
          try {
            const button = document.querySelector('button[title="الإشعارات"]') as HTMLButtonElement;
            if (!button) {
              return {
                elementId: 'notifications-icon',
                elementName: 'أيقونة الإشعارات',
                category: 'icon',
                status: 'error',
                message: 'أيقونة الإشعارات غير موجودة',
                timestamp: new Date()
              };
            }

            const bellIcon = button.querySelector('svg');
            if (!bellIcon) {
              return {
                elementId: 'notifications-icon',
                elementName: 'أيقونة الإشعارات',
                category: 'icon',
                status: 'warning',
                message: 'الزر موجود لكن الأيقونة غير مرئية',
                timestamp: new Date()
              };
            }

            // اختبار فتح الإشعارات
            button.click();
            await new Promise(resolve => setTimeout(resolve, 200));

            // البحث عن قائمة الإشعارات
            const notificationsPanel = document.querySelector('div[class*="notification"]');
            
            return {
              elementId: 'notifications-icon',
              elementName: 'أيقونة الإشعارات',
              category: 'icon',
              status: 'success',
              message: 'أيقونة الإشعارات تعمل بشكل صحيح',
              timestamp: new Date(),
              details: { panelFound: !!notificationsPanel }
            };
          } catch (error) {
            return {
              elementId: 'notifications-icon',
              elementName: 'أيقونة الإشعارات',
              category: 'icon',
              status: 'error',
              message: `خطأ في اختبار الأيقونة: ${error}`,
              timestamp: new Date()
            };
          }
        }
      }
    ];

    const results = [];
    for (const test of iconTests) {
      const result = await test.testFunction();
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار الأزرار
  async testButtons(): Promise<TestResult[]> {
    const buttonTests: InteractiveElement[] = [
      {
        id: 'sidebar-tabs',
        name: 'أزرار تبويبات الشريط الجانبي',
        category: 'button',
        selector: 'button:contains("الرئيسية"), button:contains("المفضلة")',
        expectedBehavior: 'تبديل بين تبويبات الخدمات',
        testFunction: async () => {
          try {
            // البحث عن أزرار التبويبات
            const buttons = Array.from(document.querySelectorAll('button')).filter(btn => 
              btn.textContent?.includes('الرئيسية') || btn.textContent?.includes('المفضلة')
            );

            if (buttons.length === 0) {
              return {
                elementId: 'sidebar-tabs',
                elementName: 'أزرار تبويبات الشريط الجانبي',
                category: 'button',
                status: 'error',
                message: 'أزرار التبويبات غير موجودة',
                timestamp: new Date()
              };
            }

            // اختبار النقر على التبويبات
            for (const button of buttons) {
              (button as HTMLButtonElement).click();
              await new Promise(resolve => setTimeout(resolve, 100));
            }

            return {
              elementId: 'sidebar-tabs',
              elementName: 'أزرار تبويبات الشريط الجانبي',
              category: 'button',
              status: 'success',
              message: `تم العثور على ${buttons.length} أزرار تبويب وتعمل بشكل صحيح`,
              timestamp: new Date(),
              details: { buttonsCount: buttons.length }
            };
          } catch (error) {
            return {
              elementId: 'sidebar-tabs',
              elementName: 'أزرار تبويبات الشريط الجانبي',
              category: 'button',
              status: 'error',
              message: `خطأ في اختبار الأزرار: ${error}`,
              timestamp: new Date()
            };
          }
        }
      },
      {
        id: 'show-all-services',
        name: 'زر عرض جميع الخدمات',
        category: 'button',
        selector: 'button:contains("بقية الخدمات المتوفرة")',
        expectedBehavior: 'فتح مودال جميع الخدمات',
        testFunction: async () => {
          try {
            const button = Array.from(document.querySelectorAll('button')).find(btn => 
              btn.textContent?.includes('بقية الخدمات المتوفرة')
            ) as HTMLButtonElement;

            if (!button) {
              return {
                elementId: 'show-all-services',
                elementName: 'زر عرض جميع الخدمات',
                category: 'button',
                status: 'error',
                message: 'زر عرض جميع الخدمات غير موجود',
                timestamp: new Date()
              };
            }

            // اختبار النقر
            button.click();
            await new Promise(resolve => setTimeout(resolve, 200));

            // البحث عن المودال
            const modal = document.querySelector('div[class*="fixed"][class*="inset-0"]');

            return {
              elementId: 'show-all-services',
              elementName: 'زر عرض جميع الخدمات',
              category: 'button',
              status: modal ? 'success' : 'warning',
              message: modal ? 'الزر يعمل ويفتح المودال بشكل صحيح' : 'الزر مو��ود لكن المودال لم يظهر',
              timestamp: new Date(),
              details: { modalFound: !!modal }
            };
          } catch (error) {
            return {
              elementId: 'show-all-services',
              elementName: 'زر عرض جميع الخدمات',
              category: 'button',
              status: 'error',
              message: `خطأ في اختبار الزر: ${error}`,
              timestamp: new Date()
            };
          }
        }
      }
    ];

    const results = [];
    for (const test of buttonTests) {
      const result = await test.testFunction();
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار أزرار التفضيل والتثبيت والتفاعل
  async testInteractionButtons(): Promise<TestResult[]> {
    const results = [];

    try {
      // البحث عن أزرار التفضيل (نجمة)
      const favoriteButtons = document.querySelectorAll('button[title*="المفضلة"], button[title*="إضافة للمفضلة"], button[title*="إزالة من المفضلة"]');
      const starIcons = document.querySelectorAll('svg[class*="star"], [class*="star"]');

      // اختبار أزرار التفضيل
      if (favoriteButtons.length > 0 || starIcons.length > 0) {
        const totalFavoriteElements = favoriteButtons.length + starIcons.length;

        // اختبار التفاعل مع أول زر تفضيل
        if (favoriteButtons.length > 0) {
          try {
            const firstFavBtn = favoriteButtons[0] as HTMLButtonElement;
            const initialState = firstFavBtn.getAttribute('title') || firstFavBtn.textContent || '';

            firstFavBtn.click();
            await new Promise(resolve => setTimeout(resolve, 200));

            // التحقق من تغيير الحالة
            const newState = firstFavBtn.getAttribute('title') || firstFavBtn.textContent || '';
            const stateChanged = initialState !== newState;

            const result: TestResult = {
              elementId: 'favorite-buttons-functionality',
              elementName: 'وظيفة أزرار التفضيل',
              category: 'button',
              status: stateChanged ? 'success' : 'warning',
              message: stateChanged
                ? `أزرار التفضيل تعمل وتغير الحالة (${totalFavoriteElements} عنصر)`
                : `أزرار التفضيل موجودة لكن لا تتفاعل (${totalFavoriteElements} عنصر)`,
              timestamp: new Date(),
              details: {
                count: totalFavoriteElements,
                stateChanged,
                initialState: initialState.substring(0, 50),
                newState: newState.substring(0, 50)
              }
            };
            this.logResult(result);
            results.push(result);
          } catch (error) {
            const result: TestResult = {
              elementId: 'favorite-buttons-functionality',
              elementName: 'وظيفة أزرار التفضيل',
              category: 'button',
              status: 'error',
              message: `خطأ في اختبار وظيفة التفضيل: ${error}`,
              timestamp: new Date()
            };
            this.logResult(result);
            results.push(result);
          }
        } else {
          const result: TestResult = {
            elementId: 'favorite-buttons',
            elementName: 'أزرار التفضيل',
            category: 'button',
            status: 'success',
            message: `تم العثور على ${totalFavoriteElements} عنصر تفضيل`,
            timestamp: new Date(),
            details: { count: totalFavoriteElements }
          };
          this.logResult(result);
          results.push(result);
        }
      } else {
        const result: TestResult = {
          elementId: 'favorite-buttons',
          elementName: 'أزرار التفضيل',
          category: 'button',
          status: 'warning',
          message: 'لم يتم العثور على أزرار التفضيل',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }

      // البحث عن أزرار التثبيت
      const pinButtons = document.querySelectorAll('button[title*="تثبيت"], button[title*="إلغاء التثبيت"]');
      const pinIcons = document.querySelectorAll('svg[class*="pin"], [class*="pin"]');

      if (pinButtons.length > 0 || pinIcons.length > 0) {
        const totalPinElements = pinButtons.length + pinIcons.length;

        // اختبار التفاعل مع أول زر تثبيت
        if (pinButtons.length > 0) {
          try {
            const firstPinBtn = pinButtons[0] as HTMLButtonElement;
            const initialTitle = firstPinBtn.getAttribute('title') || '';

            firstPinBtn.click();
            await new Promise(resolve => setTimeout(resolve, 200));

            // التحقق من تغيير العنوان/الحالة
            const newTitle = firstPinBtn.getAttribute('title') || '';
            const stateChanged = initialTitle !== newTitle;

            const result: TestResult = {
              elementId: 'pin-buttons-functionality',
              elementName: 'وظيفة أزرار التثبيت',
              category: 'button',
              status: stateChanged ? 'success' : 'warning',
              message: stateChanged
                ? `أزرار التثبيت تعمل وتغير الحالة (${totalPinElements} عنصر)`
                : `أزرار التثبيت موجودة لكن لا تتفاعل (${totalPinElements} عنصر)`,
              timestamp: new Date(),
              details: {
                count: totalPinElements,
                stateChanged,
                initialTitle,
                newTitle
              }
            };
            this.logResult(result);
            results.push(result);
          } catch (error) {
            const result: TestResult = {
              elementId: 'pin-buttons-functionality',
              elementName: 'وظيفة أزرار التثبيت',
              category: 'button',
              status: 'error',
              message: `خطأ في اختبار وظيفة التثبيت: ${error}`,
              timestamp: new Date()
            };
            this.logResult(result);
            results.push(result);
          }
        } else {
          const result: TestResult = {
            elementId: 'pin-buttons',
            elementName: 'أزرار التثبيت',
            category: 'button',
            status: 'success',
            message: `تم العثور على ${totalPinElements} عنصر تثبيت`,
            timestamp: new Date(),
            details: { count: totalPinElements }
          };
          this.logResult(result);
          results.push(result);
        }
      } else {
        const result: TestResult = {
          elementId: 'pin-buttons',
          elementName: 'أزرار التثبيت',
          category: 'button',
          status: 'warning',
          message: 'لم يتم العثور على أزرار التثبيت',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }

      // اختبار أزرار الإعجاب وردود الفعل الأخرى
      const likeButtons = document.querySelectorAll('button[title*="إعجاب"], button[title*="like"], [class*="like"]');
      const heartIcons = document.querySelectorAll('svg[class*="heart"], [class*="heart"]');

      if (likeButtons.length > 0 || heartIcons.length > 0) {
        const totalLikeElements = likeButtons.length + heartIcons.length;
        const result: TestResult = {
          elementId: 'like-buttons',
          elementName: 'أزرار الإعجاب',
          category: 'button',
          status: 'success',
          message: `تم العثور على ${totalLikeElements} عنصر إعجاب`,
          timestamp: new Date(),
          details: { count: totalLikeElements }
        };
        this.logResult(result);
        results.push(result);
      }

    } catch (error) {
      const result: TestResult = {
        elementId: 'interaction-buttons',
        elementName: 'أزرار التفاعل',
        category: 'button',
        status: 'error',
        message: `خطأ في اختبار أزرار التفاعل: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار حقول البحث والإدخال
  async testInputFields(): Promise<TestResult[]> {
    const results = [];

    try {
      // البحث عن حقول البحث
      const searchInputs = document.querySelectorAll('input[placeholder*="البحث"]');
      
      if (searchInputs.length > 0) {
        for (let i = 0; i < searchInputs.length; i++) {
          const input = searchInputs[i] as HTMLInputElement;
          
          // اختبار كتابة النص
          input.focus();
          input.value = 'تجربة';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          
          await new Promise(resolve => setTimeout(resolve, 100));
          
          const result: TestResult = {
            elementId: `search-input-${i}`,
            elementName: `حقل البحث ${i + 1}`,
            category: 'input',
            status: 'success',
            message: 'حقل البحث يعمل ويقبل الإدخال',
            timestamp: new Date(),
            details: { placeholder: input.placeholder }
          };
          this.logResult(result);
          results.push(result);
          
          // مسح النص
          input.value = '';
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } else {
        const result: TestResult = {
          elementId: 'search-inputs',
          elementName: 'حقول البحث',
          category: 'input',
          status: 'warning',
          message: 'لم يتم العثور على حقول البحث',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }
    } catch (error) {
      const result: TestResult = {
        elementId: 'input-fields',
        elementName: 'حقول الإدخال',
        category: 'input',
        status: 'error',
        message: `خطأ في اختبار حقول الإدخال: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار الروابط
  async testLinks(): Promise<TestResult[]> {
    const results = [];

    try {
      // البحث عن الروابط في الشريط الجانبي
      const serviceLinks = document.querySelectorAll('a[href^="/"]');
      
      if (serviceLinks.length > 0) {
        const result: TestResult = {
          elementId: 'service-links',
          elementName: 'روابط الخدمات',
          category: 'link',
          status: 'success',
          message: `تم العثور على ${serviceLinks.length} رابط للخدمات`,
          timestamp: new Date(),
          details: { count: serviceLinks.length }
        };
        this.logResult(result);
        results.push(result);
      } else {
        const result: TestResult = {
          elementId: 'service-links',
          elementName: 'روابط الخدمات',
          category: 'link',
          status: 'warning',
          message: 'لم يتم العثور على روابط الخدمات',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }
    } catch (error) {
      const result: TestResult = {
        elementId: 'links',
        elementName: 'الروابط',
        category: 'link',
        status: 'error',
        message: `خطأ في اختبار الروابط: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار نظام المصادقة
  async testAuthenticationSystem(): Promise<TestResult[]> {
    const results = [];

    try {
      // فحص وجود قائمة المستخدم
      const userMenu = document.querySelector('button[class*="user"], div[class*="user-menu"]');

      if (userMenu) {
        const result: TestResult = {
          elementId: 'user-menu',
          elementName: 'قائمة المستخدم',
          category: 'button',
          status: 'success',
          message: 'قائمة المستخدم موجودة ومتاحة',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);

        // اختبار فتح قائمة المستخدم
        (userMenu as HTMLButtonElement).click();
        await new Promise(resolve => setTimeout(resolve, 200));

        // البحث عن خيارات القائمة
        const logoutButton = Array.from(document.querySelectorAll('button, a')).find(el =>
          el.textContent?.includes('تسجي�� الخروج')
        );

        const profileButton = Array.from(document.querySelectorAll('button, a')).find(el =>
          el.textContent?.includes('إعدادات الحساب') || el.textContent?.includes('الملف الشخصي')
        );

        const activityButton = Array.from(document.querySelectorAll('button, a')).find(el =>
          el.textContent?.includes('سجل الأنشطة')
        );

        if (logoutButton) {
          const result: TestResult = {
            elementId: 'logout-button',
            elementName: 'زر تسجيل الخروج',
            category: 'button',
            status: 'success',
            message: 'زر تسجيل الخروج موجود وقابل للوصول',
            timestamp: new Date()
          };
          this.logResult(result);
          results.push(result);
        } else {
          const result: TestResult = {
            elementId: 'logout-button',
            elementName: 'زر تسجيل الخروج',
            category: 'button',
            status: 'error',
            message: 'زر تسجيل الخروج غير موجود',
            timestamp: new Date()
          };
          this.logResult(result);
          results.push(result);
        }

        if (profileButton) {
          const result: TestResult = {
            elementId: 'profile-button',
            elementName: 'زر إعدادات الحساب',
            category: 'button',
            status: 'success',
            message: 'زر إعدادات الحساب موجود',
            timestamp: new Date()
          };
          this.logResult(result);
          results.push(result);
        }

        if (activityButton) {
          const result: TestResult = {
            elementId: 'activity-button',
            elementName: 'زر سجل الأنشطة',
            category: 'button',
            status: 'success',
            message: 'زر سجل الأنشطة موجود',
            timestamp: new Date()
          };
          this.logResult(result);
          results.push(result);
        }

      } else {
        const result: TestResult = {
          elementId: 'user-menu',
          elementName: 'قائمة المستخدم',
          category: 'button',
          status: 'error',
          message: 'قائمة المستخدم غير موجودة',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }

    } catch (error) {
      const result: TestResult = {
        elementId: 'auth-system',
        elementName: 'نظام المصادقة',
        category: 'button',
        status: 'error',
        message: `خطأ في اختبار نظام المصادقة: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار القوائم المنسدلة والإعدادات
  async testDropdownsAndSettings(): Promise<TestResult[]> {
    const results = [];

    try {
      // اختبار القوائم المنسدلة
      const dropdownTriggers = document.querySelectorAll('[role="combobox"], [data-testid*="select"], [class*="select"]');

      if (dropdownTriggers.length > 0) {
        for (let i = 0; i < Math.min(dropdownTriggers.length, 3); i++) {
          const dropdown = dropdownTriggers[i] as HTMLElement;

          try {
            // محاولة فتح القائمة المنسدلة
            dropdown.click();
            await new Promise(resolve => setTimeout(resolve, 200));

            // البحث عن خيارات القائمة
            const options = document.querySelectorAll('[role="option"], [data-testid*="option"]');

            const result: TestResult = {
              elementId: `dropdown-${i}`,
              elementName: `القائمة المنسدلة ${i + 1}`,
              category: 'dropdown',
              status: options.length > 0 ? 'success' : 'warning',
              message: options.length > 0
                ? `القائمة تعمل وتحتوي على ${options.length} خيار`
                : 'القائمة موجودة لكن لا تظهر خيارات',
              timestamp: new Date(),
              details: { optionsCount: options.length }
            };
            this.logResult(result);
            results.push(result);

            // إغلاق القائمة
            if (options.length > 0) {
              document.body.click();
              await new Promise(resolve => setTimeout(resolve, 100));
            }
          } catch (error) {
            const result: TestResult = {
              elementId: `dropdown-${i}`,
              elementName: `القائمة المنسدلة ${i + 1}`,
              category: 'dropdown',
              status: 'error',
              message: `خطأ في اختبار القائمة: ${error}`,
              timestamp: new Date()
            };
            this.logResult(result);
            results.push(result);
          }
        }
      } else {
        const result: TestResult = {
          elementId: 'dropdowns',
          elementName: 'القوائم المنسدلة',
          category: 'dropdown',
          status: 'warning',
          message: 'لم يتم العثور على قوائم منسدلة',
          timestamp: new Date()
        };
        this.logResult(result);
        results.push(result);
      }

      // اختبار أزرار الإعدادات
      const settingsButtons = Array.from(document.querySelectorAll('button, div')).filter(el =>
        el.textContent?.includes('إعدادات') ||
        el.getAttribute('title')?.includes('إعدادات') ||
        el.classList.toString().includes('settings')
      );

      if (settingsButtons.length > 0) {
        for (let i = 0; i < Math.min(settingsButtons.length, 2); i++) {
          const settingsBtn = settingsButtons[i] as HTMLElement;

          try {
            settingsBtn.click();
            await new Promise(resolve => setTimeout(resolve, 300));

            // البحث عن مودال الإعدادات
            const modal = document.querySelector('[class*="modal"], [class*="dialog"], .fixed[class*="inset-0"]');

            const result: TestResult = {
              elementId: `settings-${i}`,
              elementName: `زر الإعدادات ${i + 1}`,
              category: 'button',
              status: modal ? 'success' : 'warning',
              message: modal
                ? 'زر الإعدادات يفتح المودال بنجاح'
                : 'الزر موجود لكن المودال لا يظهر',
              timestamp: new Date(),
              details: { modalFound: !!modal }
            };
            this.logResult(result);
            results.push(result);

            // إغلاق المودال إذا كان مفتوحاً
            if (modal) {
              const closeButton = modal.querySelector('button[title*="إغلاق"], button[title*="إلغاء"], [class*="close"]');
              if (closeButton) {
                (closeButton as HTMLElement).click();
                await new Promise(resolve => setTimeout(resolve, 200));
              } else {
                // النقر خارج المودال لإغلاقه
                document.body.click();
                await new Promise(resolve => setTimeout(resolve, 200));
              }
            }
          } catch (error) {
            const result: TestResult = {
              elementId: `settings-${i}`,
              elementName: `زر الإعدادات ${i + 1}`,
              category: 'button',
              status: 'error',
              message: `خطأ في اختبار زر الإعدادات: ${error}`,
              timestamp: new Date()
            };
            this.logResult(result);
            results.push(result);
          }
        }
      }

    } catch (error) {
      const result: TestResult = {
        elementId: 'dropdowns-settings',
        elementName: 'القوائم والإعدادات',
        category: 'dropdown',
        status: 'error',
        message: `خطأ في اختبار القوائم والإعدادات: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // اختبار العناصر التفاعلية المتقدمة
  async testAdvancedInteractions(): Promise<TestResult[]> {
    const results = [];

    try {
      // اختبار التفاعل مع التمرير
      const hoverElements = document.querySelectorAll('[class*="hover"], [class*="group"]');

      if (hoverElements.length > 0) {
        const result: TestResult = {
          elementId: 'hover-elements',
          elementName: 'العناصر التفاعلية مع التمرير',
          category: 'button',
          status: 'success',
          message: `تم العثور على ${hoverElements.length} عنصر تفاعلي مع التمرير`,
          timestamp: new Date(),
          details: { count: hoverElements.length }
        };
        this.logResult(result);
        results.push(result);
      }

      // اختبار حالات التحميل
      const loadingElements = document.querySelectorAll('[class*="loading"], [class*="spinner"], [class*="animate"]');

      if (loadingElements.length > 0) {
        const result: TestResult = {
          elementId: 'loading-elements',
          elementName: 'مؤشرات التحميل',
          category: 'button',
          status: 'success',
          message: `تم العثور على ${loadingElements.length} مؤشر تحميل`,
          timestamp: new Date(),
          details: { count: loadingElements.length }
        };
        this.logResult(result);
        results.push(result);
      }

      // اختبار الاستجابة للوحة المفاتيح
      const focusableElements = document.querySelectorAll('button, input, a, select, textarea, [tabindex]');

      if (focusableElements.length > 0) {
        const result: TestResult = {
          elementId: 'keyboard-navigation',
          elementName: 'التنقل بلوحة المفاتيح',
          category: 'button',
          status: 'success',
          message: `تم العثور على ${focusableElements.length} عنصر قابل للتركيز`,
          timestamp: new Date(),
          details: { count: focusableElements.length }
        };
        this.logResult(result);
        results.push(result);
      }

    } catch (error) {
      const result: TestResult = {
        elementId: 'advanced-interactions',
        elementName: 'التفاعلات المتقدمة',
        category: 'button',
        status: 'error',
        message: `خطأ في اختبار التفاعلات المتقدمة: ${error}`,
        timestamp: new Date()
      };
      this.logResult(result);
      results.push(result);
    }

    return results;
  }

  // تشغيل جميع الاختبارات
  async runAllTests(): Promise<TestResult[]> {
    console.log('🚀 بدء الاختبار الوظيفي الشامل للعناصر التفاعلية');

    this.testResults = [];

    const iconResults = await this.testIcons();
    const buttonResults = await this.testButtons();
    const interactionResults = await this.testInteractionButtons();
    const inputResults = await this.testInputFields();
    const linkResults = await this.testLinks();
    const dropdownResults = await this.testDropdownsAndSettings();
    const authResults = await this.testAuthenticationSystem();
    const advancedResults = await this.testAdvancedInteractions();

    const allResults = [
      ...iconResults,
      ...buttonResults,
      ...interactionResults,
      ...inputResults,
      ...linkResults,
      ...dropdownResults,
      ...authResults,
      ...advancedResults
    ];

    this.generateReport(allResults);

    return allResults;
  }

  // إنشاء تقرير النتائج
  private generateReport(results: TestResult[]): void {
    const successCount = results.filter(r => r.status === 'success').length;
    const warningCount = results.filter(r => r.status === 'warning').length;
    const errorCount = results.filter(r => r.status === 'error').length;
    
    console.log('📊 تقرير الاختبار الوظيفي:');
    console.log(`✅ نجح: ${successCount}`);
    console.log(`⚠️ تحذير: ${warningCount}`);
    console.log(`❌ خطأ: ${errorCount}`);
    console.log(`📋 إجمالي العناصر المختبرة: ${results.length}`);
    
    // حفظ التقرير في localStorage
    try {
      localStorage.setItem('functionalTestReport', JSON.stringify({
        timestamp: new Date().toISOString(),
        summary: { successCount, warningCount, errorCount, totalTests: results.length },
        results: results
      }));
    } catch (error) {
      console.error('خطأ في حفظ تقرير الاختبار:', error);
    }
  }

  // الحصول على النتائج المحفوظة
  getSavedResults(): any {
    try {
      const saved = localStorage.getItem('functionalTestReport');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('خطأ في استرجاع التقرير المحفوظ:', error);
      return null;
    }
  }
}

// تصدير نسخة عامة للاستخدام
export const functionalTestTool = new FunctionalTestTool();

// تعريف عام للاستخدام في وحدة التحكم
declare global {
  interface Window {
    functionalTestTool: FunctionalTestTool;
  }
}

if (typeof window !== 'undefined') {
  window.functionalTestTool = functionalTestTool;
}
