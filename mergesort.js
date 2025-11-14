// Código del algoritmo para visualización
const pythonCode = `<span class="code-line" data-line="1"><span class="code-keyword">import</span> numpy <span class="code-keyword">as</span> np</span>
<span class="code-line" data-line="2"></span>
<span class="code-line" data-line="3"><span class="code-keyword">def</span> <span class="code-function">mergesort</span>(arreglo, primero, ultimo):</span>
<span class="code-line" data-line="4">    central=<span class="code-number">0</span></span>
<span class="code-line" data-line="5">    <span class="code-keyword">if</span> (primero &lt; ultimo):</span>
<span class="code-line" data-line="6">      central = <span class="code-function">int</span>((primero+ultimo)/<span class="code-number">2</span>)</span>
<span class="code-line" data-line="7"></span>
<span class="code-line" data-line="8">      <span class="code-function">mergesort</span>(arreglo, primero, central);</span>
<span class="code-line" data-line="9">      <span class="code-function">mergesort</span>(arreglo, central+<span class="code-number">1</span>, ultimo);</span>
<span class="code-line" data-line="10">      <span class="code-function">merge</span>(arreglo, primero, central, ultimo);</span>
<span class="code-line" data-line="11"></span>
<span class="code-line" data-line="12"><span class="code-keyword">def</span> <span class="code-function">merge</span>(a, izq, medio, der):</span>
<span class="code-line" data-line="13">    </span>
<span class="code-line" data-line="14">    tmp = np.zeros(<span class="code-function">len</span>(a), dtype=int)</span>
<span class="code-line" data-line="15"></span>
<span class="code-line" data-line="16">    x = izq</span>
<span class="code-line" data-line="17">    z = izq</span>
<span class="code-line" data-line="18">    y = medio+<span class="code-number">1</span></span>
<span class="code-line" data-line="19"></span>
<span class="code-line" data-line="20">    <span class="code-keyword">while</span> x&lt;=medio <span class="code-keyword">and</span> y&lt;=der:</span>
<span class="code-line" data-line="21">            </span>
<span class="code-line" data-line="22">        <span class="code-keyword">if</span> (a[x] &lt;= a[y]):</span>
<span class="code-line" data-line="23">            tmp[z] = a[x]</span>
<span class="code-line" data-line="24">            x+=<span class="code-number">1</span></span>
<span class="code-line" data-line="25">            z+=<span class="code-number">1</span></span>
<span class="code-line" data-line="26">        <span class="code-keyword">else</span>:</span>
<span class="code-line" data-line="27">            tmp[z] = a[y]</span>
<span class="code-line" data-line="28">            y+=<span class="code-number">1</span></span>
<span class="code-line" data-line="29">            z+=<span class="code-number">1</span></span>
<span class="code-line" data-line="30">    </span>
<span class="code-line" data-line="31">    <span class="code-comment"># bucle para mover elementos que quedan</span></span>
<span class="code-line" data-line="32">    <span class="code-keyword">while</span> (x &lt;= medio):</span>
<span class="code-line" data-line="33">          tmp[z] = a[x]</span>
<span class="code-line" data-line="34">          x+=<span class="code-number">1</span></span>
<span class="code-line" data-line="35">          z+=<span class="code-number">1</span></span>
<span class="code-line" data-line="36">          </span>
<span class="code-line" data-line="37">    <span class="code-keyword">while</span> (y &lt;= der):</span>
<span class="code-line" data-line="38">          tmp[z] = a[y]</span>
<span class="code-line" data-line="39">          z+=<span class="code-number">1</span></span>
<span class="code-line" data-line="40">          y+=<span class="code-number">1</span></span>
<span class="code-line" data-line="41">    </span>
<span class="code-line" data-line="42">    <span class="code-comment"># La asignación</span></span>
<span class="code-line" data-line="43">    a[izq : der + <span class="code-number">1</span>] = tmp[izq : der + <span class="code-number">1</span>]</span>`;

// Datos del seguimiento paso a paso
const executionSteps = [
    {
        step: 0,
        title: "Estado Inicial",
        description: "Arreglo sin ordenar",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [],
        callStack: [],
        details: "Estado inicial: arr = [38, 27, 43, 3, 9, 82, 10]<br>Llamada inicial: mergesort(arr, 0, 6)"
    },
    {
        step: 1,
        title: "Llamada 1: mergesort(arr, 0, 6)",
        description: "Procesando todo el arreglo",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 6, 8],
        callStack: ["mergesort(arr, 0, 6)"],
        details: "primero=0, ultimo=6. Condición 0 < 6 es verdadera.<br>central = (0+6)/2 = 3<br>Llama a mergesort(arr, 0, 3)"
    },
    {
        step: 2,
        title: "Llamada 2: mergesort(arr, 0, 3)",
        description: "Dividiendo mitad izquierda",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 6, 8],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)"],
        details: "primero=0, ultimo=3. Condición 0 < 3 es verdadera.<br>central = (0+3)/2 = 1<br>Llama a mergesort(arr, 0, 1)"
    },
    {
        step: 3,
        title: "Llamada 3: mergesort(arr, 0, 1)",
        description: "Subdividiendo [38, 27]",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 6, 8],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)"],
        details: "primero=0, ultimo=1. Condición 0 < 1 es verdadera.<br>central = (0+1)/2 = 0<br>Llama a mergesort(arr, 0, 0)"
    },
    {
        step: 4,
        title: "Llamada 4: mergesort(arr, 0, 0)",
        description: "Caso base alcanzado [38] - Retorna a llamada 3",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)", "mergesort(arr, 0, 0)"],
        details: "primero=0, ultimo=0. Condición 0 < 0 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 5,
        title: "Continua Llamada 3: mergesort(arr, 1, 1)",
        description: "",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 9],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)"],
        details: "primero=0, ultimo=1.<br>central = (0+1)/2 = 0 "
    },
    {
        step: 6,
        title: "Llamada 4: mergesort(arr, 1, 1)",
        description: "Caso base alcanzado [27] - Retorna a llamada 3",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)", "mergesort(arr, 1, 1)"],
        details: "primero=1, ultimo=1. Condición 1 < 1 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 7,
        title: "Continua Llamada 3: mergesort(arr, 1, 1)",
        description: "Continua con la ultima linea y llama a merge(arr, 0, 0, 1)",
        array: [38, 27, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 10],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)"],
        details: "primero=0, ultimo=1.<br>central = (0+1)/2 = 0. <br> llama a merge(arr, 0, 0, 1)",
        changedIndices: [0, 1]
    },
    {
        step: 8,
        title: "Llamado 4: merge(arr, 0, 0, 1)",
        description: "Mezclando {38} y {27} - Retorna a llamada 3",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [12, 14, 16, 17, 18, 20, 22, 26, 43],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)", "merge(arr, 0, 0, 1)"],
        details: "Sub-arreglos a mezclar: {38} y {27}<br>Comparando: 38 vs 27 → tmp[0]=27, tmp[1]=38<br>Se copia a arr[0:2]<br><strong>Estado: [27, 38, 43, 3, 9, 82, 10]</strong>",
        changedIndices: [0, 1]
    },
    {
        step: 9,
        title: "Llamada 3: mergesort(arr, 0, 1)",
        description: "No hay nada mas que hacer, retorna a llamada 2",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [11],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 0, 1)"],
        details: "primero=0, ultimo=1."
    },
    {
        step: 10,
        title: "Llamada 2: mergesort(arr, 0, 3)",
        description: "Dividiendo mitad izquierda",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 6, 9],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)"],
        details: "primero=0, ultimo=3. Condición 0 < 3 es verdadera.<br>central = (0+3)/2 = 1 <br>Llama a mergesort(arr, 2, 3)"
    },
    {
        step: 11,
        title: "Llamada 3: mergesort(arr, 2, 3)",
        description: "Procesando [43, 3]",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 6, 8],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)"],
        details: "primero=2, ultimo=3. Condición 2 < 3 es verdadera.<br>central = (2+3)/2 = 2<br>Llama a mergesort(arr, 2, 2)"
    },
    {
        step: 12,
        title: "Llamada 4: mergesort(arr, 2, 2)",
        description: "Caso base [43] - Retorna a llamada 3",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)", "mergesort(arr, 2, 2)"],
        details: "primero=2, ultimo=2. Condición 2 < 2 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 13,
        title: "Continua Llamada 3: mergesort(arr, 3, 3)",
        description: "",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [3, 5, 9],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)"],
        details: "primero=2, ultimo=3.<br>central = (2+3)/2 = 2"
    },
    {
        step: 14,
        title: "Llamada 4: mergesort(arr, 3, 3)",
        description: "Caso base [3] - Retorna a llamada 3",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)", "mergesort(arr, 3, 3)"],
        details: "primero=3, ultimo=3. Condición 3 < 3 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 15,
        title: "Continua Llamada 3 y llama a merge(arr, 2, 2, 3)",
        description: "Llama a merge con los indices del arreglo {43} y {3}",
        array: [27, 38, 43, 3, 9, 82, 10],
        highlightLines: [10],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)"],
        details: "Sub-arreglos a mezclar: {43} y {3}<br>Comparando: 43 vs 3 → tmp[2]=3, tmp[3]=43<br>Se copia a arr[2:4]<br><strong>Estado: [27, 38, 43, 3, 9, 82, 10]</strong>",
        changedIndices: [2, 3]
    },
    {
        step: 16,
        title: "Llamada 4 merge(arr, 2, 2, 3)",
        description: "Mezclando {43} y {3} - y retorna a llamada 3",
        array: [27, 38, 3, 43, 9, 82, 10],
        highlightLines: [27, 38, 43, 82, 12],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)", "merge(arr, 2, 2, 3)"],
        details: "Sub-arreglos a mezclar: {43} y {3}<br>Comparando: 43 vs 3 → tmp[2]=3, tmp[3]=43<br>Se copia a arr[2:4]<br><strong>Estado: [27, 38, 3, 43, 9, 82, 10]</strong>",
        changedIndices: [2, 3]
    },
    {
        step: 17,
        title: "Continua Llamada 3, termina su ejecucion y retorna a llamada 2",
        description: "",
        array: [27, 38, 3, 43, 9, 82, 10],
        highlightLines: [11],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "mergesort(arr, 2, 3)"],
        details: "<strong>Estado: [27, 38, 3, 43, 9, 82, 10]</strong>",
        changedIndices: [2, 3]
    },
    {
        step: 18,
        title: "Continua Llamada 2: merge(arr, 0, 1, 3)",
        description: "Llama a merge con {27, 38} y {3, 43} ",
        array: [27, 38, 3, 43, 9, 82, 10],
        highlightLines: [3, 5, 6, 10],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)"],
        details: "primero=0, ultimo=3. Condición 0 < 3 es verdadera.<br>central = (0+3)/2 = 1 <br>Llama a mergesort(arr, 2, 3)",
        changedIndices: [0,1,2, 3]
    },
    {
        step: 19,
        title: "Llamada 3 - merge(arr, 0, 1, 3)",
        description: "Mezclando {27, 38} y {3, 43} - Termina y retorna a llamada 2",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [12, 14, 16, 17, 18, 20, 22, 23, 43],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)", "merge(arr, 0, 1, 3)"],
        details: "Sub-arreglos a mezclar: {27, 38} y {3, 43}<br>Comparando y mezclando: 3, 27, 38, 43<br>Se copia a arr[0:4]<br><strong>Estado: [3, 27, 38, 43, 9, 82, 10]</strong>",
        changedIndices: [0, 1, 2, 3]
    },
    {
        step: 20,
        title: "Continua Llamada 2: mergesort(arr, 0, 3)",
        description: "No hay nada mas que hacer - Retorna a Llamada 1 ",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [11],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 0, 3)"],
        details: "primero=0, ultimo=3."
    },
    {
        step: 21,
        title: "Continua Llamada 1: mergesort(arr, 0, 6)",
        description: "Procesando mitad derecha [9, 82, 10]",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6, 9],
        callStack: ["mergesort(arr, 0, 6)"],
        details: "primero=0, ultimo=6. central = (0+6)/2 = 3 <br>Llama a mergesort(arr, 4, 6)"
    },
    {
        step: 22,
        title: "Llamada 2: mergesort(arr, 4, 6)",
        description: "Procesando mitad derecha [9, 82, 10]",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6,8],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)"],
        details: "primero=4, ultimo=6. Condición 4 < 6 es verdadera.<br>central = (4+6)/2 = 5<br>Llama a mergesort(arr, 4, 5)"
    },
    {
        step: 23,
        title: "Llamada 3: mergesort(arr, 4, 5)",
        description: "Procesando [9, 82]",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6, 8],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)"],
        details: "primero=4, ultimo=5. Condición 4 < 5 es verdadera.<br>central = (4+5)/2 = 4<br>Llama a mergesort(arr, 4, 4)"
    },
    {
        step: 24,
        title: "Llamada 4: mergesort(arr, 4, 4)",
        description: "Caso base [9] - retorna a llamada 3",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)", "mergesort(arr, 4, 4)"],
        details: "primero=4, ultimo=4. Condición 4 < 4 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 25,
        title: "Continua Llamada 3: mergesort(arr, 4, 5)",
        description: "Continua con la siguiente linea ",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6, 9],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)"],
        details: "primero=4, ultimo=5.<br>central = (4+5)/2 = 4<br>Llama a mergesort(arr, 5, 5)"
    },
    {
        step: 26,
        title: "Llamada 4: mergesort(arr, 5, 5)",
        description: "Caso base [82] - Retorna a llamada 3" ,
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)", "mergesort(arr, 5, 5)"],
        details: "primero=5, ultimo=5. Condición 5 < 5 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 27,
        title: "Continua Llamada 3: mergesort(arr, 4, 4, 5)",
        description: "Llama a merge(arr, 4, 4, 5)` ",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6, 10],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)"],
        details: "primero=4, ultimo=5.<br>central = (4+5)/2 = 4 <br>Llama a merge(arr, 4, 4, 5)",
        changedIndices: [4, 5]
    },
    {
        step: 28,
        title: "Llamado 4: merge(arr, 4, 4, 5)",
        description: "Mezclando {9} y {82} - Retorna a llamado 3",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [12, 14, 16, 17, 18, 20, 22, 23, 43],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)", "merge(arr, 4, 4, 5)"],
        details: "Sub-arreglos a mezclar: {9} y {82}<br>Comparando: 9 vs 82 → tmp[4]=9, tmp[5]=82<br>Se copia a arr[4:6]<br><strong>Estado: [3, 27, 38, 43, 9, 82, 10]</strong> (sin cambios visibles)",
        changedIndices: [4,5]
    },
    {
        step: 29,
        title: "Continua Llamada 3: mergesort(arr, 4, 5)",
        description: "Termina su ejecucion y retorna a llamada 2` ",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [11],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 4, 5)"],
        details: "primero=4, ultimo=5.<br>central = (4+5)/2 = 4 "
    },
     {
        step: 30,
        title: "Llamada 2: mergesort(arr, 4, 6)",
        description: "Procesando mitad derecha [9, 82, 10]",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5, 6,9],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)"],
        details: "primero=4, ultimo=6. <br>central = (4+6)/2 = 5 <br>Llama a mergesort(arr, 6, 6)"
    },
    {
        step: 31,
        title: "Llamada 3: mergesort(arr, 6, 6)",
        description: "Caso base [10] - Retorna a llamada 2",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "mergesort(arr, 6, 6)"],
        details: "primero=6, ultimo=6. Condición 6 < 6 es FALSA.<br>// RETORNA (caso base)"
    },
    {
        step: 32,
        title: "Llamada 2: mergesort(arr, 4, 6)",
        description: "Continua la siguiente linea y llamada a merge(arr, 4, 5, 6)",
        array: [3, 27, 38, 43, 9, 82, 10],
        highlightLines: [3, 5,10],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)"],
        details: "primero=4, ultimo=6. <br>central = (4+6)/2 = 5 <br>Llama a merge(arr, 4, 5, 6)",
        changedIndices: [4, 5,6]
    },
    {
        step: 33,
        title: "Llamada 3: merge(arr, 4, 5, 6)",
        description: "Mezclando {9, 82} y {10} - Retorna a llamada 2",
        array: [3, 27, 38, 43, 9, 10, 82],
        highlightLines: [12, 14, 16, 17, 18, 20, 22, 23, 43],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)", "merge(arr, 4, 5, 6)"],
        details: "Sub-arreglos a mezclar: {9, 82} y {10}<br>Comparando: 9, 10, 82 → ordenados correctamente<br>Se copia a arr[4:7]<br><strong>Estado: [3, 27, 38, 43, 9, 10, 82]</strong>",
        changedIndices: [4, 5, 6]
    },
    {
        step: 34,
        title: "Llamada 2: mergesort(arr, 4, 6)",
        description: "No hay nada mas que hacer, termina su ejecucion y retorna a llamada 1",
        array: [3, 27, 38, 43, 9, 10, 82],
        highlightLines: [3, 5, 11],
        callStack: ["mergesort(arr, 0, 6)", "mergesort(arr, 4, 6)"],
        details: "primero=4, ultimo=6. <br>central = (4+6)/2 = 5 "
    },
    {
        step: 35,
        title: "Continua Llamada 1: mergesort(arr, 0, 6)",
        description: "Continua con la ultima linea y llama a merge(arr, 0, 3, 6)",
        array: [3, 27, 38, 43, 9, 10, 82],
        highlightLines: [3, 5, 10],
        callStack: ["mergesort(arr, 0, 6)"],
        details: "primero=0, ultimo=6. central = (0+6)/2 = 3 <br>Llama a merge(arr, 0, 3, 6)",
        changedIndices: [0, 1, 2, 3, 4, 5, 6]
    },
    {
        step: 36,
        title: "Llamada 2: merge(arr, 0, 3, 6) - MEZCLA FINAL",
        description: "Mezclando {3, 27, 38, 43} y {9, 10, 82}",
        array: [3, 9, 10, 27, 38, 43, 82],
        highlightLines: [12, 14, 16, 17, 18, 20, 22, 23, 43],
        callStack: ["mergesort(arr, 0, 6)", "merge(arr, 0, 3, 6)"],
        details: "Sub-arreglos a mezclar: {3, 27, 38, 43} y {9, 10, 82}<br>Mezclando todos los elementos en orden<br>Se copia a arr[0:7]<br><strong>Estado FINAL: [3, 9, 10, 27, 38, 43, 82]</strong>",
        changedIndices: [0, 1, 2, 3, 4, 5, 6]
    },
    {
        step: 37,
        title: "¡Algoritmo Completado! ✅",
        description: "Arreglo ordenado exitosamente",
        array: [3, 9, 10, 27, 38, 43, 82],
        highlightLines: [],
        callStack: [],
        details: "El arreglo ha sido ordenado completamente usando Merge Sort.<br>Resultado final: [3, 9, 10, 27, 38, 43, 82]<br><br>Merge Sort es un algoritmo de ordenamiento eficiente con complejidad O(n log n)."
    }
];

// Variables globales
let currentStepIndex = 0;
let autoPlayInterval = null;
let isAutoPlaying = false;

// Inicializar la aplicación
function init() {
    document.getElementById('codeContainer').innerHTML = pythonCode;
    document.getElementById('totalSteps').textContent = executionSteps.length - 1;
    
    renderTraceSteps();
    updateVisualization();
    
    // Event listeners
    document.getElementById('nextBtn').addEventListener('click', nextStep);
    document.getElementById('prevBtn').addEventListener('click', prevStep);
    document.getElementById('resetBtn').addEventListener('click', reset);
    document.getElementById('autoBtn').addEventListener('click', toggleAutoPlay);
}

// Renderizar todos los pasos del seguimiento
function renderTraceSteps() {
    const container = document.getElementById('traceContainer');
    container.innerHTML = '';
    
    executionSteps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'trace-step';
        stepDiv.id = `trace-step-${index}`;
        stepDiv.innerHTML = `
            <h3>${step.title}</h3>
            <p><strong>${step.description}</strong></p>
            <p>${step.details}</p>
        `;
        container.appendChild(stepDiv);
    });
}

// Actualizar la visualización
function updateVisualization() {
    const step = executionSteps[currentStepIndex];
    
    // Actualizar paso actual
    document.getElementById('currentStep').textContent = currentStepIndex;
    
    // Actualizar barra de progreso
    const progress = (currentStepIndex / (executionSteps.length - 1)) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    
    // Actualizar resaltado de código
    document.querySelectorAll('.code-line').forEach(line => {
        line.classList.remove('highlighted');
    });
    step.highlightLines.forEach(lineNum => {
        const line = document.querySelector(`.code-line[data-line="${lineNum}"]`);
        if (line) line.classList.add('highlighted');
    });
    
    // Actualizar pasos del seguimiento
    document.querySelectorAll('.trace-step').forEach((el, index) => {
        el.classList.remove('active', 'completed');
        if (index === currentStepIndex) {
            el.classList.add('active');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (index < currentStepIndex) {
            el.classList.add('completed');
        }
    });
    
    // Actualizar visualización del arreglo
    updateArrayVisualization(step);
    
    // Actualizar pila de llamadas
    updateCallStack(step);
    
    // Actualizar botones
    document.getElementById('prevBtn').disabled = currentStepIndex === 0;
    document.getElementById('nextBtn').disabled = currentStepIndex === executionSteps.length - 1;
}

// Actualizar visualización del arreglo
function updateArrayVisualization(step) {
    const container = document.getElementById('arrayVisualization');
    container.innerHTML = '';
    
    step.array.forEach((value, index) => {
        const item = document.createElement('div');
        item.className = 'array-item';
        item.textContent = value;
        
        if (step.changedIndices && step.changedIndices.includes(index)) {
            item.classList.add('changed');
        }
        
        container.appendChild(item);
    });
}

// Actualizar pila de llamadas
function updateCallStack(step) {
    const container = document.getElementById('stackFrames');
    container.innerHTML = '';
    
    if (step.callStack.length === 0) {
        container.innerHTML = '<p style="color: #999; font-style: italic;">Pila vacía</p>';
        return;
    }
    
    step.callStack.forEach((call, index) => {
        const frame = document.createElement('div');
        frame.className = 'stack-frame';
        if (index === step.callStack.length - 1) {
            frame.classList.add('active');
        }
        frame.textContent = call;
        container.appendChild(frame);
    });
}

// Navegación
function nextStep() {
    if (currentStepIndex < executionSteps.length - 1) {
        currentStepIndex++;
        updateVisualization();
    }
}

function prevStep() {
    if (currentStepIndex > 0) {
        currentStepIndex--;
        updateVisualization();
    }
}

function reset() {
    currentStepIndex = 0;
    stopAutoPlay();
    updateVisualization();
}

// Auto-play
function toggleAutoPlay() {
    if (isAutoPlaying) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

function startAutoPlay() {
    isAutoPlaying = true;
    document.getElementById('autoBtn').textContent = '⏸️ Pausar';
    document.getElementById('autoBtn').classList.remove('btn-success');
    document.getElementById('autoBtn').classList.add('btn-secondary');
    
    autoPlayInterval = setInterval(() => {
        if (currentStepIndex < executionSteps.length - 1) {
            nextStep();
        } else {
            stopAutoPlay();
        }
    }, 2000);
}

function stopAutoPlay() {
    isAutoPlaying = false;
    document.getElementById('autoBtn').textContent = '⏩ Auto';
    document.getElementById('autoBtn').classList.remove('btn-secondary');
    document.getElementById('autoBtn').classList.add('btn-success');
    
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);
