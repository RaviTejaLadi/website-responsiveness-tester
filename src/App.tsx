import { useState } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { RotateCcw, Eye, ExternalLink, AlertCircle, Globe, Zap, Shield, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from './components/ui/alert';
import { screenSizes } from './utils/screenSizes';
import { categories } from './utils/categories';
import type { IDeviceCategories } from './types/IDeviceCategories';
import HeroHeader from './components/HeroHeader';
import { Card, CardContent, CardHeader } from './components/ui/card';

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
        const proxyUrl = `https://cors-anywhere.herokuapp.com/${originalUrl}`;
        setPreviewUrl(proxyUrl);
      } else {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 md:p-6 lg:p-8">
      <div className="mx-auto w-full">
        {/* Header */}
        <HeroHeader
          icon={<Globe className="h-10 w-10 text-white" />}
          title="Responsive Design Tester"
          subtitle="Instantly preview your site on every device size — pixel-perfect, accurate, and fast."
        />

        {/* Input Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-lg shadow-2xl border border-white/20 p-3 md:p-6 mb-8 md:mb-12">
          <div className="space-y-6">
            <div className="space-y-3">
              <label htmlFor="url-input" className="block text-sm font-semibold text-slate-700 mb-2">
                Website URL
              </label>
              <Input
                id="url-input"
                type="url"
                placeholder="Enter website URL (e.g., example.com or https://example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                className="text-lg h-12 bg-white/80 backdrop-blur-sm"
              />
            </div>

            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex flex-col sm:flex-row gap-3 flex-1">
                <Button
                  onClick={handleLoadPreview}
                  disabled={!url.trim() || isLoading}
                  className="flex-1 text-base font-semibold shadow-lg"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 border-white mr-3" />
                      Loading Preview...
                    </>
                  ) : (
                    <>
                      <Eye className="h-5 w-5 mr-3" />
                      Preview Website
                    </>
                  )}
                </Button>

                <Button variant="outline" onClick={handleReset} className="flex-none px-6  font-semibold" title="Reset">
                  <RotateCcw className="h-5 w-5 mr-2" />
                  Reset
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-lg">
                <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <Shield className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <span>Proxy Mode</span>
                </div>
                <Button
                  variant={useProxy ? 'default' : 'outline'}
                  size="sm"
                  onClick={toggleProxy}
                  className="font-semibold"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  {useProxy ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        {previewUrl && (
          <div className="bg-white/70 backdrop-blur-xl rounded-lg shadow-2xl border border-white/20 overflow-hidden">
            {/* Error Alert */}
            {hasError && (
              <Alert className="m-6 border-amber-200/50 bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-sm">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  <div className="space-y-3">
                    <p className="font-semibold">Unable to load the website. This could be due to:</p>
                    <ul className="list-disc list-inside text-sm space-y-1 ml-4">
                      <li>Website blocking iframe embedding (X-Frame-Options)</li>
                      <li>HTTPS/SSL certificate issues</li>
                      <li>Website doesn't exist or is temporarily down</li>
                      <li>CORS restrictions</li>
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={toggleProxy}
                        className="flex-1 sm:flex-none font-semibold"
                      >
                        Try {useProxy ? 'Direct' : 'Proxy'} Mode
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(originalUrl, '_blank')}
                        className="flex-1 sm:flex-none font-semibold"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            {/* Screen Size Controls */}
            <div className="border-b border-slate-200/50 p-6">
              <div className="space-y-6">
                {/* Category Selector */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-slate-800">Device Category</h3>
                  <div className="flex flex-wrap gap-3">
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
                        className={`font-semibold ${
                          activeCategory === categoryName ? `${color} text-white shadow-lg transform scale-105` : ''
                        }`}
                      >
                        {categoryName}
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">{devices.length}</span>
                      </Button>
                    ))}
                    <Button
                      variant={activeSize === 'custom' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setActiveCategory('Custom');
                        setActiveSize('custom');
                      }}
                      className="font-semibold"
                    >
                      Custom Size
                    </Button>
                  </div>
                </div>

                {/* Device Selector and Custom Width */}
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
                  {activeCategory !== 'Custom' && (
                    <div className="space-y-2 w-[70%]">
                      <label className="text-sm font-semibold text-slate-700">Select Device</label>
                      <Select value={activeSize} onValueChange={setActiveSize}>
                        <SelectTrigger className="w-full h-12 bg-white/80">
                          <SelectValue placeholder="Select a device size" />
                        </SelectTrigger>
                        <SelectContent className="bg-white/95 backdrop-blur-sm">
                          {isDeviceCategory(activeCategory) &&
                            categories[activeCategory].devices.map(([key, device]) => (
                              <SelectItem key={key} value={key} className="py-3 hover:bg-slate-50/80">
                                <div className="flex items-center gap-3 w-full">
                                  <device.icon className="h-4 w-4 flex-shrink-0 text-slate-600" />
                                  <span className="font-medium text-sm flex-1">{device.label}</span>
                                  <span className="text-xs text-slate-500">
                                    {device.width}×{device.height}
                                  </span>
                                </div>
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {activeSize === 'custom' && (
                    <div className="flex-1 space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Custom Width</label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          placeholder="Width in pixels"
                          value={customWidth}
                          onChange={(e) => setCustomWidth(e.target.value)}
                          className="flex-1 h-12 bg-white/80"
                          min="320"
                          max="5120"
                        />
                        <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-3 rounded-xl">px</span>
                      </div>
                    </div>
                  )}

                  {/* Current Viewport Info */}
                  <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg p-4 border border-slate-200/50 w-[20%]">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-slate-600">Current Viewport</div>
                      <div className="text-lg font-bold text-slate-800">{getCurrentWidth()}px × auto</div>
                      {activeSize !== 'custom' && screenSizes.hasOwnProperty(activeSize) && (
                        <div className="text-xs text-slate-500">
                          {
                            (screenSizes as Record<string, (typeof screenSizes)[keyof typeof screenSizes]>)[activeSize]
                              .label
                          }
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Frame */}
            <div className="p-6 rounded-lg">
              <div
                className="mx-auto transition-all duration-700 ease-out overflow-x-auto"
                style={{
                  width: `${Math.min(
                    getCurrentWidth(),
                    window.innerWidth - (window.innerWidth < 640 ? 32 : window.innerWidth < 768 ? 64 : 96)
                  )}px`,
                  maxWidth: '100%',
                }}
              >
                <div
                  className="relative  shadow-2xl overflow-hidden min-w-[320px] border border-slate-200/50 rounded-lg"
                  style={{ width: `${getCurrentWidth()}px` }}
                >
                  {/* Browser Chrome Simulation */}
                  <div className="bg-primary rounded-t-lg rou px-4 py-3 flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400 shadow-sm"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-sm"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400 shadow-sm"></div>
                    </div>
                    <div className="flex-1 bg-white/80 rounded-lg px-4 py-2 text-sm text-slate-600 truncate ml-4 min-w-0 font-medium">
                      {previewUrl}
                    </div>
                  </div>

                  {/* Website Frame */}
                  <div className="relative" style={{ height: '600px' }}>
                    {isLoading ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white to-slate-50">
                        <div className="text-center space-y-4">
                          <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
                          <div className="space-y-2">
                            <p className="text-slate-700 font-semibold">Loading website...</p>
                            <p className="text-slate-500 text-sm">This may take a moment</p>
                          </div>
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
            <div className="px-6 py-4 bg-gradient-to-r from-slate-50/50 to-blue-50/50 border-t border-slate-200/50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-slate-500 text-center sm:text-left">
                  Preview may not be 100% accurate due to iframe limitations. Some websites may block embedding.
                </p>
                {originalUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(originalUrl, '_blank')}
                    className="font-semibold"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open Original
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Getting Started */}
        {!previewUrl && (
          <div className=" py-4 px-6">
            <HeroHeader
              icon={<Eye className="h-12 w-12 text-white" />}
              title="Ready to test responsiveness?"
              subtitle={`Enter a website URL above and choose from ${
                Object.keys(screenSizes).length
              }+ real device sizes to see how
              it looks and behaves across different viewports.`}
            />

            {/* Device Categories Overview */}
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 max-w-7xl mx-auto mb-12 space-y-6">
              {Object.entries(categories).map(([categoryName, { color, devices }]) => {
                const Icon = devices[0]?.[1]?.icon;
                return (
                  <Card
                    key={categoryName}
                    className="break-inside-avoid bg-white/70 backdrop-blur-sm rounded-lg shadow-xl border border-white/20 hover:scale-105 transition-transform duration-300"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`inline-flex items-center justify-center w-12 h-12 ${color} rounded-lg shadow-lg`}
                        >
                          {Icon && <Icon className="h-6 w-6 text-white" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-lg">{categoryName}</h4>
                          <p className="text-sm text-slate-600 font-medium">{devices.length} devices available</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="text-xs text-slate-500 space-y-2">
                        {devices.slice(0, 2).map((deviceEntry: [string, { label: string }]) => (
                          <div key={deviceEntry[0]} className="bg-slate-50 rounded-lg px-3 py-2">
                            {deviceEntry[1].label}
                          </div>
                        ))}
                        {devices.length > 2 && (
                          <div className="text-center pt-1">
                            <span className="text-slate-400 font-medium">+{devices.length - 2} more</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-slate-400 text-center text-sm font-medium">
              Including iPhone, Samsung, Google Pixel, iPad, MacBook, Surface, and many more devices...
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
