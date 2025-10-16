'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Search, TrendingUp, TrendingDown, Star } from 'lucide-react';
import Link from 'next/link';

interface StockSearchProps {
  onStockSelect: (symbol: string) => void;
  selectedStock: string;
}

export function StockSearch({ onStockSelect, selectedStock }: StockSearchProps) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  // Popular stocks and CSE stocks with mock data
  const popularStocks = [
    // US Stocks
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.43, change: 2.1, popular: true, market: 'US' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 138.21, change: -0.8, popular: true, market: 'US' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.85, change: 1.5, popular: true, market: 'US' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 144.98, change: 0.7, popular: true, market: 'US' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 219.16, change: -3.2, popular: true, market: 'US' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 481.86, change: 4.8, popular: true, market: 'US' },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 296.73, change: 1.9, popular: true, market: 'US' },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 421.25, change: -1.1, popular: false, market: 'US' },
    { symbol: 'ORCL', name: 'Oracle Corp.', price: 98.43, change: 0.9, popular: false, market: 'US' },
    { symbol: 'CRM', name: 'Salesforce Inc.', price: 214.38, change: -0.4, popular: false, market: 'US' },
    
    // Colombo Stock Exchange (CSE) Stocks
    { symbol: 'JKH', name: 'John Keells Holdings PLC', price: 145.50, change: 1.2, popular: true, market: 'CSE' },
    { symbol: 'COMB', name: 'Commercial Bank of Ceylon PLC', price: 89.75, change: -0.5, popular: true, market: 'CSE' },
    { symbol: 'DIAL', name: 'Dialog Axiata PLC', price: 12.40, change: 2.3, popular: true, market: 'CSE' },
    { symbol: 'HNB', name: 'Hatton National Bank PLC', price: 198.25, change: 0.8, popular: true, market: 'CSE' },
    { symbol: 'SAMP', name: 'Sampath Bank PLC', price: 67.50, change: -1.1, popular: true, market: 'CSE' },
    { symbol: 'NDB', name: 'National Development Bank PLC', price: 78.90, change: 1.5, popular: true, market: 'CSE' },
    { symbol: 'LIOC', name: 'Lanka IOC PLC', price: 34.20, change: 3.2, popular: false, market: 'CSE' },
    { symbol: 'CALT', name: 'Caltagirone Lanka PLC', price: 28.75, change: 2.1, popular: false, market: 'CSE' },
    { symbol: 'RICH', name: 'Richard Pieris PLC', price: 15.60, change: 1.8, popular: false, market: 'CSE' },
    { symbol: 'EXPO', name: 'Expolanka Holdings PLC', price: 4.85, change: -2.3, popular: false, market: 'CSE' },
    { symbol: 'NEST', name: 'Nestle Lanka PLC', price: 2850.00, change: 0.3, popular: false, market: 'CSE' },
    { symbol: 'UNILEVER', name: 'Unilever Sri Lanka PLC', price: 4200.00, change: -0.7, popular: false, market: 'CSE' },
    { symbol: 'AITK', name: 'Aitken Spence PLC', price: 68.25, change: 1.4, popular: false, market: 'CSE' },
    { symbol: 'CFIN', name: 'Central Finance Company PLC', price: 125.75, change: 0.9, popular: false, market: 'CSE' },
    { symbol: 'DIPD', name: 'Dipped Products PLC', price: 42.30, change: -1.5, popular: false, market: 'CSE' },
  ];

  const filteredStocks = popularStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchValue.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  const selectedStockInfo = popularStocks.find(stock => stock.symbol === selectedStock);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="flex-1">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={open}
                className="w-full md:w-96 justify-between h-12 text-left"
              >
                <div className="flex items-center gap-3">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="font-semibold">{selectedStock}</div>
                    {selectedStockInfo && (
                      <div className="text-xs text-muted-foreground">
                        {selectedStockInfo.name}
                      </div>
                    )}
                  </div>
                </div>
                {selectedStockInfo && (
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">${selectedStockInfo.price}</span>
                    <div className={`flex items-center gap-1 ${
                      selectedStockInfo.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedStockInfo.change >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span className="text-xs">
                        {selectedStockInfo.change >= 0 ? '+' : ''}{selectedStockInfo.change}%
                      </span>
                    </div>
                  </div>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-96 p-0">
              <Command>
                <CommandInput 
                  placeholder="Search stocks..." 
                  value={searchValue}
                  onValueChange={setSearchValue}
                />
                <CommandEmpty>No stocks found.</CommandEmpty>
                <CommandGroup heading="Popular US Stocks">
                  {filteredStocks.filter(stock => stock.popular && stock.market === 'US').map((stock) => (
                    <CommandItem
                      key={stock.symbol}
                      value={stock.symbol}
                      onSelect={(currentValue) => {
                        onStockSelect(currentValue.toUpperCase());
                        setOpen(false);
                        setSearchValue('');
                      }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <div>
                            <div className="font-semibold">{stock.symbol}</div>
                            <div className="text-xs text-muted-foreground">
                              {stock.name} • {stock.market}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">${stock.price}</div>
                          <div className={`text-xs flex items-center gap-1 ${
                            stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {stock.change >= 0 ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : (
                              <TrendingDown className="h-3 w-3" />
                            )}
                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                          </div>
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
                <CommandGroup heading="Popular CSE Stocks">
                  {filteredStocks.filter(stock => stock.popular && stock.market === 'CSE').map((stock) => (
                    <CommandItem
                      key={stock.symbol}
                      value={stock.symbol}
                      onSelect={(currentValue) => {
                        onStockSelect(currentValue.toUpperCase());
                        setOpen(false);
                        setSearchValue('');
                      }}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-3">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <div>
                            <div className="font-semibold">{stock.symbol}</div>
                            <div className="text-xs text-muted-foreground">
                              {stock.name} • {stock.market}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">Rs. {stock.price}</div>
                          <div className={`text-xs flex items-center gap-1 ${
                            stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {stock.change >= 0 ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : (
                              <TrendingDown className="h-3 w-3" />
                            )}
                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                          </div>
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
                {filteredStocks.filter(stock => !stock.popular).length > 0 && (
                  <CommandGroup heading="Other Stocks">
                    {filteredStocks.filter(stock => !stock.popular).map((stock) => (
                      <CommandItem
                        key={stock.symbol}
                        value={stock.symbol}
                        onSelect={(currentValue) => {
                          onStockSelect(currentValue.toUpperCase());
                          setOpen(false);
                          setSearchValue('');
                        }}
                      >
                        <div className="flex items-center justify-between w-full">
                          <div>
                            <div className="font-semibold">{stock.symbol}</div>
                            <div className="text-xs text-muted-foreground">
                              {stock.name} • {stock.market}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">
                              {stock.market === 'CSE' ? 'Rs.' : '$'} {stock.price}
                            </div>
                            <div className={`text-xs flex items-center gap-1 ${
                              stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {stock.change >= 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {stock.change >= 0 ? '+' : ''}{stock.change}%
                            </div>
                          </div>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex flex-wrap gap-2">
          {popularStocks.filter(stock => stock.popular && stock.market === 'US').slice(0, 2).concat(
            popularStocks.filter(stock => stock.popular && stock.market === 'CSE').slice(0, 2)
          ).map((stock) => (
            <Link
              key={stock.symbol}
              href={`/stock/${stock.symbol.toLowerCase()}`}
            >
              <Button
                variant={selectedStock === stock.symbol ? "default" : "outline"}
                size="sm"
                className="flex items-center gap-2"
              >
                <span>{stock.symbol}</span>
                <Badge variant="outline" className="text-xs">
                  {stock.market}
                </Badge>
                <span className={`text-xs ${
                  stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.change >= 0 ? '+' : ''}{stock.change}%
                </span>
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}