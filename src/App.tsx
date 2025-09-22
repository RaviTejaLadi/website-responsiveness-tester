import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RotateCcw, Eye, ExternalLink, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { screenSizes } from './utils/screenSizes';
import { categories } from './utils/categories';
import type { IDeviceCategories } from './types/IDeviceCategories';

const App = () => {
  const [url, setUrl] = useState('https://example.com');
  const [previewUrl, setPreviewUrl] = useState('');
  const [originalUrl, setOriginalUrl] = useState('');
  const [activeSize, setActiveSize] = useState('iphone-12');
  const [activeCategory, setActiveCategory] = useState('Mobile');
  const [customWidth, setCustomWidth] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [useProxy, setUseProxy] = useState(true);

  const handleLoadPreview = () => {
    if (!url.trim()) return;

    setIsLoading(true);
    setHasError(false);

    // Add protocol if missing
    let formattedUrl = url.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = 'https://' + formattedUrl;
    }

    setOriginalUrl(formattedUrl);

    // Use proxy service to bypass iframe restrictions
    if (useProxy) {
      // Using cors-anywhere as a proxy (you might need to host your own instance)
      const proxyUrl = `https://cors-anywhere.herokuapp.com/${formattedUrl}`;
      setPreviewUrl(proxyUrl);
    } else {
      setPreviewUrl(formattedUrl);
    }

    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleIframeError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const toggleProxy = () => {
    setUseProxy(!useProxy);
    if (originalUrl) {
      setIsLoading(true);
      setHasError(false);

      if (!useProxy) {
        // Switching to proxy
        const proxyUrl = `https://cors-anywhere.herokuapp.com/${originalUrl}`;
        setPreviewUrl(proxyUrl);
      } else {
        // Switching to direct
        setPreviewUrl(originalUrl);
      }

      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleReset = () => {
    setUrl('');
    setPreviewUrl('');
    setOriginalUrl('');
    setCustomWidth('');
    setActiveSize('iphone-12');
    setHasError(false);
    setUseProxy(true);
  };

  const getCurrentWidth = () => {
    if (activeSize === 'custom' && customWidth) {
      return parseInt(customWidth) || 1440;
    }
    return screenSizes?.[activeSize as keyof typeof screenSizes]?.width || 1440;
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleLoadPreview();
    }
  };
  function isDeviceCategory(category: string): category is keyof IDeviceCategories {
    return ['Mobile', 'Tablet', 'Laptop', 'Desktop', 'Generic'].includes(category);
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-2 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8 px-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-1 sm:mb-2">
            Website Responsiveness Tester
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            Preview any website across different screen sizes instantly
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col gap-3 sm:gap-4 ">
            <div className="space-y-2">
              <label htmlFor="url-input" className="block text-xs sm:text-sm font-medium text-slate-700">
                Website URL
              </label>
              <Input
                id="url-input"
                type="url"
                placeholder="Enter website URL (e.g., example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                className="text-sm sm:text-base md:text-lg h-10 sm:h-11 md:h-12"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 h-[2rem]">
              <Button
                onClick={handleLoadPreview}
                disabled={!url.trim() || isLoading}
                className="flex-1 sm:flex-none px-4 sm:px-6 h-10 sm:h-auto text-sm sm:text-base"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Loading...
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleReset}
                className="flex-1 sm:flex-none px-4 h-10 sm:h-auto text-sm sm:text-base"
                title="Reset"
              >
                <RotateCcw className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Reset</span>
              </Button>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 p-2 sm:p-3 bg-slate-50 rounded-md sm:rounded-lg">
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <AlertCircle className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 flex-shrink-0" />
                  <span className="text-slate-700">Use proxy to bypass iframe restrictions</span>
                </div>
                <Button
                  variant={useProxy ? 'default' : 'outline'}
                  size="sm"
                  onClick={toggleProxy}
                  className="text-xs h-7 px-3 self-end sm:self-auto"
                >
                  {useProxy ? 'Proxy On' : 'Proxy Off'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        {previewUrl && (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden">
            {/* Error Alert */}
            {hasError && (
              <Alert className="m-2 sm:m-4 border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm">Unable to load the website. This could be due to:</p>
                    <ul className="list-disc list-inside text-xs space-y-1 ml-2 sm:ml-4">
                      <li>Website blocking iframe embedding (X-Frame-Options)</li>
                      <li>HTTPS/SSL certificate issues</li>
                      <li>Website doesn't exist or is temporarily down</li>
                      <li>CORS restrictions</li>
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-2 mt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={toggleProxy}
                        className="text-xs h-8 flex-1 sm:flex-none"
                      >
                        Try {useProxy ? 'Direct' : 'Proxy'} Mode
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(originalUrl, '_blank')}
                        className="text-xs h-8 flex-1 sm:flex-none"
                      >
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            )}
            {/* Screen Size Controls */}
            <div className="border-b border-slate-200 p-2 sm:p-4">
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                {/* Category Selector */}
                <div className="flex flex-wrap gap-2">
                  {Object.entries(categories).map(([categoryName, { color, devices }]) => (
                    <Button
                      key={categoryName}
                      variant={activeCategory === categoryName ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setActiveCategory(categoryName);
                        if (devices.length > 0) {
                          setActiveSize(devices[0][0]);
                        }
                      }}
                      className={`text-xs h-8 ${activeCategory === categoryName ? color + ' text-white' : ''}`}
                    >
                      {categoryName} ({devices.length})
                    </Button>
                  ))}
                  <Button
                    variant={activeSize === 'custom' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => {
                      setActiveCategory('Custom');
                      setActiveSize('custom');
                    }}
                    className="text-xs h-8"
                  >
                    Custom
                  </Button>
                </div>

                {/* Device Selector */}
                {activeCategory !== 'Custom' && (
                  <Select value={activeSize} onValueChange={setActiveSize}>
                    <SelectTrigger className="w-full sm:w-[450px] h-[45px]">
                      <SelectValue placeholder="Select a device size" />
                    </SelectTrigger>
                    <SelectContent className="w-full bg-white">
                      {isDeviceCategory(activeCategory) &&
                        categories[activeCategory].devices.map(([key, device]) => {
                          return (
                            <SelectItem
                              key={key}
                              value={key}
                              className="py-2 w-full flex gap-2 items-center justify-between"
                            >
                              <div className="flex items-center gap-2 w-full">
                                <device.icon className="h-4 w-4 flex-shrink-0" />
                                <span className="font-medium text-sm truncate flex-1">{device.label}</span>
                              </div>
                              <div className="text-xs opacity-75">
                                {device.width}px × {device.height}px
                              </div>
                            </SelectItem>
                          );
                        })}
                    </SelectContent>
                  </Select>
                )}
                <div className="flex gap-2 items-center">
                  {/* Custom Width Input */}
                  {activeSize === 'custom' && (
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Input
                        type="number"
                        placeholder="Width (px)"
                        value={customWidth}
                        onChange={(e) => setCustomWidth(e.target.value)}
                        className="w-full sm:w-32 h-8 text-xs sm:text-sm"
                        min="320"
                        max="5120"
                      />
                      <span className="text-xs sm:text-sm text-slate-500 whitespace-nowrap">px</span>
                    </div>
                  )}

                  {/* Current Viewport Info */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 bg-slate-50 rounded-lg">
                    <div className="text-xs sm:text-sm text-slate-600">
                      <span className="font-semibold">Current viewport:</span> {getCurrentWidth()}px × auto
                    </div>
                    {activeSize !== 'custom' && screenSizes.hasOwnProperty(activeSize) && (
                      <div className="text-xs text-slate-500">
                        {
                          (screenSizes as Record<string, (typeof screenSizes)[keyof typeof screenSizes]>)[activeSize]
                            .label
                        }{' '}
                        |{' '}
                        {
                          (screenSizes as Record<string, (typeof screenSizes)[keyof typeof screenSizes]>)[activeSize]
                            .category
                        }
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="p-2 sm:p-4 md:p-6 bg-slate-50">
              <div
                className="mx-auto transition-all duration-500 ease-in-out overflow-x-auto"
                style={{
                  width: `${Math.min(
                    getCurrentWidth(),
                    window.innerWidth - (window.innerWidth < 640 ? 16 : window.innerWidth < 768 ? 32 : 48)
                  )}px`,
                  maxWidth: '100%',
                }}
              >
                <div
                  className="relative bg-white rounded-md sm:rounded-lg shadow-xl overflow-hidden min-w-[320px]"
                  style={{ width: `${getCurrentWidth()}px` }}
                >
                  {/* Browser Chrome Simulation */}
                  <div className="bg-slate-200 px-2 sm:px-4 py-1 sm:py-2 flex items-center gap-1 sm:gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 bg-white rounded px-2 sm:px-3 py-1 text-[10px] sm:text-xs text-slate-600 truncate ml-2 sm:ml-4 min-w-0">
                      {previewUrl}
                    </div>
                  </div>

                  {/* Website Frame */}
                  <div
                    className="relative"
                    style={{ height: window.innerWidth < 640 ? '400px' : window.innerWidth < 768 ? '500px' : '600px' }}
                  >
                    {isLoading ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-white">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-600 mx-auto mb-2 sm:mb-4"></div>
                          <p className="text-slate-600 text-xs sm:text-sm">Loading website...</p>
                        </div>
                      </div>
                    ) : (
                      <iframe
                        src={previewUrl}
                        className="w-full h-full border-0"
                        title={`Website preview at ${getCurrentWidth()}px width`}
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation"
                        loading="lazy"
                        onError={handleIframeError}
                        onLoad={() => setHasError(false)}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Info Footer */}
            <div className="px-3 sm:px-6 py-3 sm:py-4 bg-slate-50 border-t">
              <div className="flex flex-col gap-2">
                <p className="text-[10px] sm:text-xs text-slate-500 text-center sm:text-left">
                  Preview may not be 100% accurate due to iframe limitations. Some websites may block embedding or
                  behave differently in frames.
                </p>
                {originalUrl && (
                  <div className="flex justify-center sm:justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(originalUrl, '_blank')}
                      className="text-[10px] sm:text-xs h-6 sm:h-8 px-2 sm:px-3"
                    >
                      <ExternalLink className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
                      Open Original
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Getting Started */}
        {!previewUrl && (
          <div className="text-center py-8 sm:py-12 px-4">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full mb-3 sm:mb-4">
              <Eye className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
            </div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-900 mb-2">
              Ready to test responsiveness?
            </h3>
            <p className="text-slate-600 mb-4 sm:mb-6 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
              Enter a website URL above and choose from {Object.keys(screenSizes).length}+ real device sizes to see how
              it looks.
            </p>

            {/* Device Categories Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-6">
              {Object.entries(categories).map(([categoryName, { color, devices }]) => {
                const Icon = devices[0][1].icon;
                return (
                  <div key={categoryName} className="bg-white rounded-lg p-4 shadow-sm border">
                    <div className={`inline-flex items-center justify-center w-8 h-8 ${color} rounded-full mb-2`}>
                      {devices[0] && <Icon className="h-4 w-4 text-white" />}
                    </div>
                    <h4 className="font-medium text-slate-900 mb-1">{categoryName}</h4>
                    <p className="text-xs text-slate-500 mb-2">{devices.length} devices</p>
                    <div className="text-xs text-slate-400">
                      {devices
                        .slice(0, 2)
                        .map((deviceEntry: [string, { label: string }]) => deviceEntry[1].label)
                        .join(', ')}
                      {devices.length > 2 && ` +${devices.length - 2} more`}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-xs text-slate-400">
              Including iPhone, Samsung, Google Pixel, iPad, MacBook, Surface, Dell, and more...
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
