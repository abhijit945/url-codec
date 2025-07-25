import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Code, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { ModeToggle } from '@/components/mode-toggle';

function App() {
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const encodeUrl = (text: string): string => {
        return encodeURIComponent(text);
    };

    const decodeUrl = (text: string): string => {
        try {
            return decodeURIComponent(text);
        } catch (err) {
            return `'Invalid URL encoding' ${err}`;
        }
    };

    const handleEncode = () => {
        setOutput(encodeUrl(input));
    };

    const handleDecode = () => {
        setOutput(decodeUrl(input));
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(output);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleClear = () => {
        setInput('');
        setOutput('');
    };

    return (
        <div className='bg-background'>
            <header className='relative rounded-b-xl overflow-hidden bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-orange-500/10 backdrop-blur-md border-white/10 shadow-2xl shadow-cyan-500/10'>
                <div className='absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-teal-400/20 to-orange-400/20 animate-pulse'></div>
                <div className='absolute inset-0 opacity-30'>
                    <div className='absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob drop-shadow-lg'></div>
                    <div className='absolute top-0 right-1/4 w-96 h-96 bg-teal-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000 drop-shadow-lg'></div>
                    <div className='absolute -bottom-8 left-1/3 w-96 h-96 bg-orange-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000 drop-shadow-lg'></div>
                </div>
                <div className='relative z-10 px-4 py-6'>
                    <div className='w-full max-w-7xl mx-auto'>
                        <div className='flex items-center justify-between'>
                            <div className='flex-1'></div>
                            <h1 className='text-3xl font-bold bg-gradient-to-r from-cyan-600 via-teal-600 to-orange-600 bg-clip-text text-transparent'>
                                URL Codec
                            </h1>
                            <div className='flex-1 flex justify-end'>
                                <ModeToggle />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className='w-full max-w-7xl mx-auto p-4 lg:p-6'>
                {/* Main Tool Section */}
                <section className='max-w-4xl mx-auto mb-12' aria-labelledby='tool-heading'>
                    <Card>
                        <CardHeader>
                            <CardTitle id="tool-heading">URL Encoder/Decoder</CardTitle>
                            <CardDescription>
                                Enter text or URL to encode/decode, then see the
                                result below
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-6'>
                            <div className='space-y-2'>
                                <Label htmlFor='input'>Input</Label>
                                <textarea
                                    id='input'
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder='Enter your text or URL here...'
                                    className='w-full min-h-[200px] p-3 border border-input bg-background text-foreground rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring'
                                    aria-describedby='input-description'
                                />
                                <p id='input-description' className='sr-only'>
                                    Enter the text or URL you want to encode or decode
                                </p>
                            </div>

                            <div className='flex gap-2'>
                                <Button
                                    onClick={handleEncode}
                                    className='flex-1'
                                >
                                    Encode URL
                                </Button>
                                <Button
                                    onClick={handleDecode}
                                    className='flex-1'
                                >
                                    Decode URL
                                </Button>
                            </div>

                            <div className='space-y-2'>
                                <Label htmlFor='output'>Output</Label>
                                <textarea
                                    id='output'
                                    value={output}
                                    readOnly
                                    placeholder='Result will appear here...'
                                    className='w-full min-h-[200px] p-3 border border-input bg-muted text-foreground rounded-md resize-none focus:outline-none'
                                    aria-describedby='output-description'
                                />
                                <p id='output-description' className='sr-only'>
                                    The encoded or decoded result will appear here
                                </p>
                            </div>

                            <div className='flex gap-2'>
                                <Button
                                    onClick={handleCopy}
                                    variant='outline'
                                    className='flex-1'
                                >
                                    <Copy className='w-4 h-4 mr-2' />
                                    Copy Result
                                </Button>
                                <Button
                                    onClick={handleClear}
                                    variant='outline'
                                    className='flex-1'
                                >
                                    <RotateCcw className='w-4 h-4 mr-2' />
                                    Clear All
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </section>

                {/* Examples Section */}
                <section className='mb-8' aria-labelledby='examples-heading'>
                    <h2 id="examples-heading" className='text-2xl lg:text-3xl font-bold mb-6 text-center'>
                        Examples
                    </h2>
                    <div className='grid gap-6 md:grid-cols-2 max-w-5xl mx-auto'>
                        <Card>
                            <CardHeader>
                                <CardTitle className='flex items-center gap-2'>
                                    <Code className='w-5 h-5' />
                                    URL Encoding Example
                                </CardTitle>
                                <CardDescription>
                                    Convert special characters to URL-safe
                                    format
                                </CardDescription>
                            </CardHeader>
                            <CardContent className='space-y-4'>
                                <div>
                                    <Label>Input:</Label>
                                    <code className='block mt-1 p-3 bg-muted rounded text-sm'>
                                        https://example.com/search?q=hello
                                        world&type=text
                                    </code>
                                </div>
                                <div>
                                    <Label>Output:</Label>
                                    <code className='block mt-1 p-3 bg-muted rounded text-sm'>
                                        https%3A//example.com/search%3Fq%3Dhello%20world%26type%3Dtext
                                    </code>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle className='flex items-center gap-2'>
                                    <Code className='w-5 h-5' />
                                    URL Decoding Example
                                </CardTitle>
                                <CardDescription>
                                    Convert URL-encoded text back to readable
                                    format
                                </CardDescription>
                            </CardHeader>
                            <CardContent className='space-y-4'>
                                <div>
                                    <Label>Input:</Label>
                                    <code className='block mt-1 p-3 bg-muted rounded text-sm'>
                                        https%3A//example.com/search%3Fq%3Dhello%20world%26type%3Dtext
                                    </code>
                                </div>
                                <div>
                                    <Label>Output:</Label>
                                    <code className='block mt-1 p-3 bg-muted rounded text-sm'>
                                        https://example.com/search?q=hello
                                        world&type=text
                                    </code>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default App;
