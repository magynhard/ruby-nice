<a name="Env"></a>

## Env
ENV class port of ruby.

As JavaScript does not support bracket methods, we have a getter and setter instead.

For Node.js only, does not work inside a browser.

* [Env](#Env)
    * [.get(name)](#Env.get) &rarr; <code>string</code>
    * [.set(name, value)](#Env.set) &rarr; <code>string</code>

<a name="Env.get"></a>

### Env.get(name) &rarr; <code>string</code>
Get value of given environment variable name in current process
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 


**Example**
```js
// get environment variable PATH
 const path_value = Env.get('PATH');
```
<a name="Env.set"></a>

### Env.set(name, value) &rarr; <code>string</code>
Set value of given environment variable name in current process
**See**: https://docs.ruby-lang.org/en/4.0/ENV.html#method-c-5B-5D-3D  

| Param | Type |
| --- | --- |
| name | <code>string</code> | 
| value | <code>string</code> | 


**Example**
```js
// set environment variable MY_VAR to 'my_value'
Env.set('MY_VAR', 'my_value');
```
