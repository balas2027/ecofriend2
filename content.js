// Content script to extract product information from Amazon and Flipkart

class ProductExtractor {
  constructor() {
    this.isAmazon = window.location.hostname.includes('amazon');
    this.isFlipkart = window.location.hostname.includes('flipkart');
    this.init();
  }

  init() {
    // Wait for page to load completely
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.extractAndAnalyze());
    } else {
      setTimeout(() => this.extractAndAnalyze(), 1000);
    }
  }

  extractProductTitle() {
    let productTitle = '';

    if (this.isAmazon) {
      // Amazon product title selectors
      const titleSelectors = [
        '#productTitle',
        '[data-a-size="large"] span',
        '.a-size-large.product-title-word-break',
        'span.a-size-large',
        'h1.a-size-large span',
        '[id="productTitle"] span'
      ];

      for (const selector of titleSelectors) {
        const element = document.querySelector(selector);
        if (element && element.textContent.trim()) {
          productTitle = element.textContent.trim();
          break;
        }
      }
    } else if (this.isFlipkart) {
      // Flipkart product title selectors
      const titleSelectors = [
        '.B_NuCI',
        'span.B_NuCI',
        'h1.yhB1nd',
        'span.yhB1nd',
        '[data-testid="product-title"]',
        '.G6XhBx',
        'h1 span'
      ];

      for (const selector of titleSelectors) {
        const element = document.querySelector(selector);
        if (element && element.textContent.trim()) {
          productTitle = element.textContent.trim();
          break;
        }
      }
    }

    // Fallback: extract from URL or page title
    if (!productTitle) {
      // Try to extract from URL
      const urlPath = window.location.pathname;
      if (this.isAmazon) {
        const match = urlPath.match(/\/([^\/]+)\/dp\//);
        if (match) {
          productTitle = decodeURIComponent(match[1]).replace(/-/g, ' ');
        }
      } else if (this.isFlipkart) {
        const match = urlPath.match(/\/([^\/]+)\/p\//);
        if (match) {
          productTitle = decodeURIComponent(match[1]).replace(/-/g, ' ');
        }
      }
    }

    // Final fallback: use document title
    if (!productTitle && document.title) {
      productTitle = document.title.split('-')[0].trim();
    }

    return productTitle;
  }

  extractProductDetails() {
    const productTitle = this.extractProductTitle();
    const productUrl = window.location.href;

    // Extract additional details if available
    let productImage = '';
    let productPrice = '';

    if (this.isAmazon) {
      // Amazon image selector
      const imgElement = document.querySelector('#landingImage, .a-dynamic-image, [data-a-image-name="landingImage"]');
      if (imgElement) productImage = imgElement.src;

      // Amazon price selector
      const priceElement = document.querySelector('.a-price-whole, .a-offscreen, .a-price.a-text-price .a-offscreen');
      if (priceElement) productPrice = priceElement.textContent.trim();

    } else if (this.isFlipkart) {
      // Flipkart image selector
      const imgElement = document.querySelector('._396cs4[data-testid="product-image"], ._2r_T1I img, .CXW8mj img');
      if (imgElement) productImage = imgElement.src;

      // Flipkart price selector
      const priceElement = document.querySelector('._30jeq3._16Jk6d, ._1_WHN1, .CEmiEU ._16Jk6d');
      if (priceElement) productPrice = priceElement.textContent.trim();
    }

    return {
      title: productTitle,
      url: productUrl,
      image: productImage,
      price: productPrice,
      isAmazon: this.isAmazon,
      isFlipkart: this.isFlipkart,
      timestamp: Date.now()
    };
  }

  async extractAndAnalyze() {
    try {
      const productDetails = this.extractProductDetails();
      
      if (productDetails.title && productDetails.title.length > 3) {
        console.log('EcoChoice: Product detected:', productDetails.title);
        
        // Send to background script for analysis
        chrome.runtime.sendMessage({
          action: 'analyzeProduct',
          productTitle: productDetails.title,
          productUrl: productDetails.url,
          isAmazon: this.isAmazon
        }, (response) => {
          if (response) {
            console.log('EcoChoice: Analysis complete:', response.analysis.rating);
            
            // Store additional product details
            chrome.storage.local.set({ 
              lastProductDetails: productDetails,
              lastAnalysis: response 
            });

            // Add visual indicator to page (optional)
            this.addPageIndicator(response.analysis);
          }
        });
      } else {
        console.log('EcoChoice: Could not extract product title');
      }
    } catch (error) {
      console.error('EcoChoice: Error extracting product details:', error);
    }
  }

  addPageIndicator(analysis) {
    // Remove existing indicator
    const existingIndicator = document.getElementById('ecochoice-indicator');
    if (existingIndicator) existingIndicator.remove();

    // Create floating indicator
    const indicator = document.createElement('div');
    indicator.id = 'ecochoice-indicator';
    indicator.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${analysis.color};
        color: white;
        padding: 10px 15px;
        border-radius: 25px;
        font-size: 14px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif;
        cursor: pointer;
        transition: transform 0.2s;
      " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
        ${analysis.emoji} ${analysis.rating}
      </div>
    `;
    
    // Add click handler to open extension popup
    indicator.addEventListener('click', () => {
      // This will encourage users to click the extension icon
      alert('Click the EcoChoice extension icon in the toolbar to see detailed sustainability analysis and alternatives!');
    });

    document.body.appendChild(indicator);

    // Auto-hide after 5 seconds
    setTimeout(() => {
      if (indicator && indicator.parentNode) {
        indicator.style.opacity = '0.7';
        setTimeout(() => {
          if (indicator && indicator.parentNode) {
            indicator.remove();
          }
        }, 2000);
      }
    }, 5000);
  }
}

// Initialize the product extractor
if (window.location.pathname.includes('/dp/') || window.location.pathname.includes('/p/')) {
  new ProductExtractor();
}

// Listen for URL changes (for single page apps)
let currentUrl = location.href;
setInterval(() => {
  if (location.href !== currentUrl) {
    currentUrl = location.href;
    if (window.location.pathname.includes('/dp/') || window.location.pathname.includes('/p/')) {
      setTimeout(() => new ProductExtractor(), 2000);
    }
  }
}, 1000);