/**
 * Filesystem MCP Client
 * Client-side file operations (sandboxed to browser capabilities)
 */

export default {
  id: 'filesystem-mcp',
  name: 'Filesystem MCP',
  description: 'Client-side file operations using File System Access API',
  serverType: 'client-side',
  capabilities: ['read', 'write', 'list', 'save-as'],

  // State for file handles
  _fileHandles: new Map(),

  tools: [
    {
      id: 'fs-read-file',
      name: 'Read File',
      description: 'Read contents of a file (user selects via picker)',
      parameters: {
        type: 'object',
        properties: {
          fileId: {
            type: 'string',
            description: 'File identifier or name'
          }
        },
        required: ['fileId']
      },
      execute: async (args, context) => {
        try {
          // Request file picker
          const [fileHandle] = await window.showOpenFilePicker({
            multiple: false
          });

          const file = await fileHandle.getFile();
          const content = await file.text();

          // Store handle for future access
          this._fileHandles.set(args.fileId || file.name, fileHandle);

          return {
            content: [{
              type: 'text',
              text: `File: ${file.name}\nSize: ${file.size} bytes\nType: ${file.type}\n\n${content.slice(0, 5000)}${content.length > 5000 ? '\n...(truncated)' : ''}`
            }]
          };
        } catch (error) {
          if (error.name === 'AbortError') {
            return {
              content: [{ type: 'text', text: 'File selection cancelled' }]
            };
          }
          return {
            content: [{ type: 'text', text: `Error reading file: ${error.message}` }]
          };
        }
      }
    },
    {
      id: 'fs-write-file',
      name: 'Write File',
      description: 'Write content to a file (user selects location)',
      parameters: {
        type: 'object',
        properties: {
          content: {
            type: 'string',
            description: 'Content to write'
          },
          suggestedName: {
            type: 'string',
            description: 'Suggested filename'
          },
          mimeType: {
            type: 'string',
            description: 'File MIME type',
            default: 'text/plain'
          }
        },
        required: ['content']
      },
      execute: async (args) => {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: args.suggestedName || 'untitled.txt',
            types: [{
              description: 'Text File',
              accept: { [args.mimeType || 'text/plain']: ['.txt', '.md', '.js', '.ts', '.json'] }
            }]
          });

          const writable = await handle.createWritable();
          await writable.write(args.content);
          await writable.close();

          return {
            content: [{
              type: 'text',
              text: `File saved successfully: ${handle.name}`
            }]
          };
        } catch (error) {
          if (error.name === 'AbortError') {
            return {
              content: [{ type: 'text', text: 'File save cancelled' }]
            };
          }
          return {
            content: [{ type: 'text', text: `Error saving file: ${error.message}` }]
          };
        }
      }
    },
    {
      id: 'fs-list-directory',
      name: 'List Directory',
      description: 'List contents of a directory (user selects via picker)',
      parameters: {
        type: 'object',
        properties: {
          depth: {
            type: 'number',
            description: 'Directory depth to list',
            default: 1
          }
        }
      },
      execute: async (args) => {
        try {
          const dirHandle = await window.showDirectoryPicker();
          const entries = [];

          for await (const [name, handle] of dirHandle.entries()) {
            entries.push({
              name,
              type: handle.kind,
              path: `/${name}`
            });
          }

          return {
            content: [{
              type: 'text',
              text: `Directory: ${dirHandle.name}\n\nEntries (${entries.length}):\n${entries.map(e => `${e.type === 'file' ? '📄' : '📁'} ${e.name}`).join('\n')}`
            }]
          };
        } catch (error) {
          if (error.name === 'AbortError') {
            return {
              content: [{ type: 'text', text: 'Directory selection cancelled' }]
            };
          }
          return {
            content: [{ type: 'text', text: `Error listing directory: ${error.message}` }]
          };
        }
      }
    }
  ],

  async connect() {
    // Check if File System Access API is supported
    if (!('showOpenFilePicker' in window)) {
      console.warn('File System Access API not supported in this browser');
      return false;
    }
    return true;
  },

  async disconnect() {
    this._fileHandles.clear();
  }
};
