### Claves del Seguimiento

*   `mergesort(arr, p, u)`: Indica una llamada a la función con el arreglo y los índices `primero` y `ultimo`.
*   `central = ...`: Muestra el cálculo del punto medio.
*   `merge(arr, izq, m, der)`: Indica una llamada a la función de mezcla.
*   `// RETORNA`: Indica que la función ha llegado a su caso base (`primero >= ultimo`) y termina.
*   **Estado del arreglo `arr`:** Mostrará el contenido del arreglo `arr` COMPLETO cada vez que la función `merge` termine de modificarlo. La indentación representará la profundidad de la recursión.

---

### Seguimiento Detallado

**Estado inicial:** `arr = [38, 27, 43, 3, 9, 82, 10]`
**Llamada inicial desde `main`:** `mergesort(arr, 0, 6)`

1.  **Llamada 1: `mergesort(arr, 0, 6)`**
    *   `primero=0`, `ultimo=6`. Condición `0 < 6` es **verdadera**.
    *   `central = (0+6)/2 = 3`.
    *   Llama a `mergesort(arr, 0, 3)`.
        *   // Se pausa la Llamada 1.

    2.  **Llamada 2: `mergesort(arr, 0, 3)`**
        *   `primero=0`, `ultimo=3`. Condición `0 < 3` es **verdadera**.
        *   `central = (0+3)/2 = 1`.
        *   Llama a `mergesort(arr, 0, 1)`.
            *   // Se pausa la Llamada 2.

        3.  **Llamada 3: `mergesort(arr, 0, 1)`**
            *   `primero=0`, `ultimo=1`. Condición `0 < 1` es **verdadera**.
            *   `central = (0+1)/2 = 0`.
            *   Llama a `mergesort(arr, 0, 0)`.
                *   // Se pausa la Llamada 3.

                4.  **Llamada 4: `mergesort(arr, 0, 0)`**
                    *   `primero=0`, `ultimo=0`. Condición `0 < 0` es **falsa**.
                    *   // RETORNA a la Llamada 3.

            *   (Continúa Llamada 3) Llama a `mergesort(arr, 1, 1)`.
                *   // Se pausa la Llamada 3.

                5.  **Llamada 5: `mergesort(arr, 1, 1)`**
                    *   `primero=1`, `ultimo=1`. Condición `1 < 1` es **falsa**.
                    *   // RETORNA a la Llamada 3.

            *   (Continúa Llamada 3) Llama a `merge(arr, 0, 0, 1)`.
                *   Sub-arreglos a mezclar: `{38}` y `{27}`.
                *   `tmp` se llena en la sección `[0, 1]` con `{27, 38}`.
                *   Se copia `tmp[0:2]` a `arr[0:2]`.
                *   **Estado del arreglo `arr`: `[27, 38, 43, 3, 9, 82, 10]`**
            *   // La Llamada 3 termina y RETORNA a la Llamada 2.

        *   (Continúa Llamada 2) La primera llamada recursiva ha terminado. Ahora llama a `mergesort(arr, 2, 3)`.
            *   // Se pausa la Llamada 2.

        6.  **Llamada 6: `mergesort(arr, 2, 3)`**
            *   `primero=2`, `ultimo=3`. Condición `2 < 3` es **verdadera**.
            *   `central = (2+3)/2 = 2`.
            *   Llama a `mergesort(arr, 2, 2)`.
                *   // Se pausa la Llamada 6.

                7.  **Llamada 7: `mergesort(arr, 2, 2)`**
                    *   `primero=2`, `ultimo=2`. Condición `2 < 2` es **falsa**.
                    *   // RETORNA a la Llamada 6.

            *   (Continúa Llamada 6) Llama a `mergesort(arr, 3, 3)`.
                *   // Se pausa la Llamada 6.

                8.  **Llamada 8: `mergesort(arr, 3, 3)`**
                    *   `primero=3`, `ultimo=3`. Condición `3 < 3` es **falsa**.
                    *   // RETORNA a la Llamada 6.

            *   (Continúa Llamada 6) Llama a `merge(arr, 2, 2, 3)`.
                *   Sub-arreglos a mezclar: `{43}` y `{3}`.
                *   `tmp` se llena en la sección `[2, 3]` con `{3, 43}`.
                *   Se copia `tmp[2:4]` a `arr[2:4]`.
                *   **Estado del arreglo `arr`: `[27, 38, 3, 43, 9, 82, 10]`**
            *   // La Llamada 6 termina y RETORNA a la Llamada 2.

        *   (Continúa Llamada 2) Ambas llamadas recursivas han terminado. Ahora llama a `merge(arr, 0, 1, 3)`.
            *   Sub-arreglos a mezclar: `{27, 38}` y `{3, 43}`.
            *   `tmp` se llena en la sección `[0, 3]` con `{3, 27, 38, 43}`.
            *   Se copia `tmp[0:4]` a `arr[0:4]`.
            *   **Estado del arreglo `arr`: `[3, 27, 38, 43, 9, 82, 10]`**
        *   // La Llamada 2 termina y RETORNA a la Llamada 1.

    *   (Continúa Llamada 1) La primera llamada recursiva (`mergesort` de la mitad izquierda) ha terminado. Ahora llama a `mergesort(arr, 4, 6)`.
        *   // Se pausa la Llamada 1.

    9.  **Llamada 9: `mergesort(arr, 4, 6)`**
        *   `primero=4`, `ultimo=6`. Condición `4 < 6` es **verdadera**.
        *   `central = (4+6)/2 = 5`.
        *   Llama a `mergesort(arr, 4, 5)`.
            *   // Se pausa la Llamada 9.

            10. **Llamada 10: `mergesort(arr, 4, 5)`**
                *   `primero=4`, `ultimo=5`. Condición `4 < 5` es **verdadera**.
                *   `central = (4+5)/2 = 4`.
                *   Llama a `mergesort(arr, 4, 4)`.
                    *   // Se pausa la Llamada 10.

                    11. **Llamada 11: `mergesort(arr, 4, 4)`** -> RETORNA.

                *   (Continúa Llamada 10) Llama a `mergesort(arr, 5, 5)`.
                    *   // Se pausa la Llamada 10.

                    12. **Llamada 12: `mergesort(arr, 5, 5)`** -> RETORNA.

                *   (Continúa Llamada 10) Llama a `merge(arr, 4, 4, 5)`.
                    *   Sub-arreglos a mezclar: `{9}` y `{82}`.
                    *   `tmp` se llena en la sección `[4, 5]` con `{9, 82}`.
                    *   Se copia `tmp[4:6]` a `arr[4:6]`.
                    *   **Estado del arreglo `arr`: `[3, 27, 38, 43, 9, 82, 10]`** (Sin cambios visibles en este paso).
                *   // La Llamada 10 termina y RETORNA a la Llamada 9.

        *   (Continúa Llamada 9) La primera llamada recursiva ha terminado. Ahora llama a `mergesort(arr, 6, 6)`.
            *   // Se pausa la Llamada 9.

            13. **Llamada 13: `mergesort(arr, 6, 6)`** -> RETORNA.

        *   (Continúa Llamada 9) Ambas llamadas recursivas han terminado. Ahora llama a `merge(arr, 4, 5, 6)`.
            *   Sub-arreglos a mezclar: `{9, 82}` y `{10}`.
            *   `tmp` se llena en la sección `[4, 6]` con `{9, 10, 82}`.
            *   Se copia `tmp[4:7]` a `arr[4:7]`.
            *   **Estado del arreglo `arr`: `[3, 27, 38, 43, 9, 10, 82]`**
        *   // La Llamada 9 termina y RETORNA a la Llamada 1.

    *   (Continúa Llamada 1) Ambas llamadas recursivas (izquierda y derecha) han terminado. Ahora se ejecuta la **mezcla final**: `merge(arr, 0, 3, 6)`.
        *   Sub-arreglos a mezclar: `{3, 27, 38, 43}` y `{9, 10, 82}`.
        *   `tmp` se llena en la sección `[0, 6]` con `{3, 9, 10, 27, 38, 43, 82}`.
        *   Se copia `tmp[0:7]` a `arr[0:7]`.
        *   **Estado del arreglo `arr`: `[3, 9, 10, 27, 38, 43, 82]`**
    *   // La Llamada 1 (la original) termina y RETORNA a `main`.

---


4.1. Resultado final:
**Salida:**
```
[ 3  9 10 27 38 43 82]
