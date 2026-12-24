//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
globalThis['last-seen'] = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [Collection, KtList]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [Collection, KtList, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.u5(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [KtSet, Collection]);
  initMetadataForInterface(Continuation, 'Continuation');
  initMetadataForClass(InterceptedCoroutine, 'InterceptedCoroutine', VOID, VOID, [Continuation]);
  initMetadataForClass(CoroutineImpl, 'CoroutineImpl', VOID, InterceptedCoroutine, [Continuation]);
  initMetadataForObject(CompletedContinuation, 'CompletedContinuation', VOID, VOID, [Continuation]);
  initMetadataForClass(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1, VOID, VOID, CoroutineImpl);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty1, 'KProperty1');
  initMetadataForClass(CharacterCodingException, 'CharacterCodingException', CharacterCodingException_init_$Create$, Exception);
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_1, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(AbstractIterator, 'AbstractIterator');
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForClass(SubList_0, 'SubList', VOID, AbstractList, [RandomAccess]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_5);
  initMetadataForCompanion(Companion_6);
  initMetadataForCompanion(Companion_7);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(SequenceScope, 'SequenceScope', VOID, VOID, VOID, [1]);
  initMetadataForClass(SequenceBuilderIterator, 'SequenceBuilderIterator', SequenceBuilderIterator, SequenceScope, [Continuation], [1]);
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(RingBuffer$iterator$1, VOID, VOID, AbstractIterator);
  initMetadataForClass(RingBuffer, 'RingBuffer', VOID, AbstractList, [RandomAccess]);
  initMetadataForLambda(windowedIterator$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
  initMetadataForObject(Key, 'Key');
  function releaseInterceptedContinuation(continuation) {
  }
  initMetadataForInterface(ContinuationInterceptor, 'ContinuationInterceptor');
  initMetadataForObject(EmptyCoroutineContext, 'EmptyCoroutineContext');
  initMetadataForClass(CoroutineSingletons, 'CoroutineSingletons', VOID, Enum);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_10);
  initMetadataForObject(State, 'State');
  initMetadataForClass(LinesIterator, 'LinesIterator');
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForClass(lineSequence$$inlined$Sequence$1);
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(Failure, 'Failure');
  initMetadataForClass(NotImplementedError, 'NotImplementedError', NotImplementedError, Error_0);
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Triple, 'Triple');
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(UInt, 'UInt', VOID, VOID, [Comparable]);
  initMetadataForClass(Vec, 'Vec');
  initMetadataForClass(Cell, 'Cell');
  initMetadataForClass(Block, 'Block');
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Arena, 'Arena');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Entry_0, 'Entry');
  initMetadataForObject(Names, 'Names');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Board, 'Board', Board);
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Challenge, 'Challenge');
  initMetadataForClass(Skill, 'Skill', VOID, Enum);
  initMetadataForObject(Bots, 'Bots');
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForClass(Seat, 'Seat', Seat);
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(Match, 'Match');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(PrizeDial, 'PrizeDial');
  initMetadataForClass(Version, 'Version');
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(Qr, 'Qr');
  initMetadataForCompanion(Companion_19);
  initMetadataForClass(Route, 'Route');
  initMetadataForClass(Noise, 'Noise');
  initMetadataForClass(ReadKind, 'ReadKind', VOID, Enum);
  initMetadataForClass(Read, 'Read');
  initMetadataForObject(ReadFactory, 'ReadFactory');
  initMetadataForClass(Rng, 'Rng');
  initMetadataForClass(Call, 'Call');
  initMetadataForClass(CallResult, 'CallResult');
  initMetadataForClass(ReadResult, 'ReadResult');
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Score, 'Score');
  initMetadataForCompanion(Companion_20);
  initMetadataForClass(Booth, 'Booth', Booth);
  initMetadataForClass(HostPanel, 'HostPanel');
  initMetadataForClass(Screen, 'Screen', VOID, Enum);
  initMetadataForCompanion(Companion_21);
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(App, 'App', App);
  initMetadataForClass(Demo, 'Demo');
  initMetadataForClass(ResultScreen, 'ResultScreen');
  initMetadataForCompanion(Companion_22);
  initMetadataForClass(Sound, 'Sound', Sound);
  initMetadataForClass(Tone, 'Tone');
  initMetadataForClass(View, 'View');
  initMetadataForCompanion(Companion_23);
  initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Stage, 'Stage');
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex_0(_this__u8e3s4));
  }
  function filterNotNull(_this__u8e3s4) {
    return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function firstOrNull(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4[0];
    }
    return tmp;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function toSet(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4[0]);
      default:
        return toCollection(_this__u8e3s4, LinkedHashSet_init_$Create$_0(mapCapacity(_this__u8e3s4.length)));
    }
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function filterNotNullTo(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!(element == null)) {
        destination.e(element);
      }
    }
    return destination;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.e(item);
    }
    return destination;
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.f(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.f(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.f(truncated);
    }
    buffer.f(postfix);
    return buffer;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_1(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.f(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.f(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.f(truncated);
    }
    buffer.f(postfix);
    return buffer;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.j())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      list.e(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.j() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function lastOrNull(_this__u8e3s4) {
    return _this__u8e3s4.o() ? null : _this__u8e3s4.n(_this__u8e3s4.j() - 1 | 0);
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.o())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.n(get_lastIndex_1(_this__u8e3s4));
  }
  function sorted(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.j() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sort(this_0);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    sort_0(this_1);
    return this_1;
  }
  function takeLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    var size = _this__u8e3s4.j();
    if (n >= size)
      return toList(_this__u8e3s4);
    if (n === 1)
      return listOf(last(_this__u8e3s4));
    var list = ArrayList_init_$Create$_0(n);
    if (isInterface(_this__u8e3s4, RandomAccess)) {
      var inductionVariable = size - n | 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          list.e(_this__u8e3s4.n(index));
        }
         while (inductionVariable < size);
    } else {
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = _this__u8e3s4.p(size - n | 0);
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        list.e(item);
      }
    }
    return list;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.j() + elements.j() | 0);
      result.q(_this__u8e3s4);
      result.q(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function sum(_this__u8e3s4) {
    var sum = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      sum = sum + element | 0;
    }
    return sum;
  }
  function chunked(_this__u8e3s4, size) {
    return windowed(_this__u8e3s4, size, size, true);
  }
  function max(_this__u8e3s4) {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var max = iterator.i();
    while (iterator.h()) {
      var e = iterator.i();
      if (compareTo(max, e) < 0)
        max = e;
    }
    return max;
  }
  function minOrNull(_this__u8e3s4) {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      return null;
    var min = iterator.i();
    while (iterator.h()) {
      var e = iterator.i();
      // Inline function 'kotlin.comparisons.minOf' call
      var a = min;
      min = Math.min(a, e);
    }
    return min;
  }
  function maxWith(_this__u8e3s4, comparator) {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var max = iterator.i();
    while (iterator.h()) {
      var e = iterator.i();
      if (comparator.compare(max, e) < 0)
        max = e;
    }
    return max;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.j()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.n(0);
          } else {
            tmp_0 = _this__u8e3s4.g().i();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.j() : false) ? _this__u8e3s4.n(index) : null;
  }
  function minus(_this__u8e3s4, element) {
    var result = ArrayList_init_$Create$_0(collectionSizeOrDefault(_this__u8e3s4, 10));
    var removed = false;
    // Inline function 'kotlin.collections.filterTo' call
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element_0 = _iterator__ex2g4s.i();
      var tmp;
      if (!removed && equals(element_0, element)) {
        removed = true;
        tmp = false;
      } else {
        tmp = true;
      }
      if (tmp) {
        result.e(element_0);
      }
    }
    return result;
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.j() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.j();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.e(_this__u8e3s4.n(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.p(n);
          while (_iterator__ex2g4s.h()) {
            var item = _iterator__ex2g4s.i();
            list.e(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      if (count >= n)
        list.e(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      sum = sum + element;
      count = count + 1 | 0;
      checkCountOverflow(count);
    }
    return count === 0 ? NaN : sum / count;
  }
  function single_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return single_1(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var single = iterator.i();
      if (iterator.h())
        throw IllegalArgumentException_init_$Create$_0('Collection has more than one element.');
      return single;
    }
  }
  function minOrNull_0(_this__u8e3s4) {
    var iterator = _this__u8e3s4.g();
    if (!iterator.h())
      return null;
    var min = iterator.i();
    while (iterator.h()) {
      var e = iterator.i();
      if (compareTo(min, e) > 0)
        min = e;
    }
    return min;
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.i();
    }
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function windowed(_this__u8e3s4, size, step, partialWindows) {
    step = step === VOID ? 1 : step;
    partialWindows = partialWindows === VOID ? false : partialWindows;
    checkWindowSizeStep(size, step);
    var tmp;
    if (isInterface(_this__u8e3s4, RandomAccess)) {
      tmp = isInterface(_this__u8e3s4, KtList);
    } else {
      tmp = false;
    }
    if (tmp) {
      var thisSize = _this__u8e3s4.j();
      var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
      var result = ArrayList_init_$Create$_0(resultCapacity);
      var index = 0;
      $l$loop: while (0 <= index ? index < thisSize : false) {
        var windowSize = coerceAtMost_0(size, thisSize - index | 0);
        if (windowSize < size && !partialWindows)
          break $l$loop;
        // Inline function 'kotlin.collections.List' call
        // Inline function 'kotlin.collections.MutableList' call
        var list = ArrayList_init_$Create$_0(windowSize);
        // Inline function 'kotlin.repeat' call
        var inductionVariable = 0;
        if (inductionVariable < windowSize)
          do {
            var index_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var tmp$ret$4 = _this__u8e3s4.n(index_0 + index | 0);
            list.e(tmp$ret$4);
          }
           while (inductionVariable < windowSize);
        result.e(list);
        index = index + step | 0;
      }
      return result;
    }
    var result_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = windowedIterator(_this__u8e3s4.g(), size, step, partialWindows, false);
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      result_0.e(element);
    }
    return result_0;
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.i();
      while (iterator.h())
        last_0 = iterator.i();
      return last_0;
    }
  }
  function single_1(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.j()) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('List is empty.');
      case 1:
        tmp = _this__u8e3s4.n(0);
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('List has more than one element.');
    }
    return tmp;
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.o())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.n(0);
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      destination.e(item);
    }
    return destination;
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_9().r_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_10.s(_this__u8e3s4, to, -1);
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast_0(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function toList_0(_this__u8e3s4) {
    var it = _this__u8e3s4.g();
    if (!it.h())
      return emptyList();
    var element = it.i();
    if (!it.h())
      return listOf(element);
    var dst = ArrayList_init_$Create$();
    dst.e(element);
    while (it.h()) {
      dst.e(it.i());
    }
    return dst;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.t_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).g = function () {
    return this.t_1.g();
  };
  function take_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring(_this__u8e3s4, 0, coerceAtMost_0(n, _this__u8e3s4.length));
  }
  function singleOrNull(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) === 1 ? charSequenceGet(_this__u8e3s4, 0) : null;
  }
  function chunked_0(_this__u8e3s4, size) {
    return windowed_0(_this__u8e3s4, size, size, true);
  }
  function drop_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested character count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return substring_0(_this__u8e3s4, coerceAtMost_0(n, _this__u8e3s4.length));
  }
  function reversed(_this__u8e3s4) {
    return StringBuilder_init_$Create$_0(_this__u8e3s4).v();
  }
  function windowed_0(_this__u8e3s4, size, step, partialWindows) {
    step = step === VOID ? 1 : step;
    partialWindows = partialWindows === VOID ? false : partialWindows;
    return windowed_1(_this__u8e3s4, size, step, partialWindows, windowed$lambda);
  }
  function windowed_1(_this__u8e3s4, size, step, partialWindows, transform) {
    step = step === VOID ? 1 : step;
    partialWindows = partialWindows === VOID ? false : partialWindows;
    checkWindowSizeStep(size, step);
    var thisSize = charSequenceLength(_this__u8e3s4);
    var resultCapacity = (thisSize / step | 0) + ((thisSize % step | 0) === 0 ? 0 : 1) | 0;
    var result = ArrayList_init_$Create$_0(resultCapacity);
    var index = 0;
    $l$loop: while (0 <= index ? index < thisSize : false) {
      var end = index + size | 0;
      var tmp;
      if (end < 0 || end > thisSize) {
        var tmp_0;
        if (partialWindows) {
          tmp_0 = thisSize;
        } else {
          break $l$loop;
        }
        tmp = tmp_0;
      } else {
        tmp = end;
      }
      var coercedEnd = tmp;
      result.e(transform(charSequenceSubSequence(_this__u8e3s4, index, coercedEnd)));
      index = index + step | 0;
    }
    return result;
  }
  function windowed$lambda(it) {
    return toString_1(it);
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.w_1, other instanceof Char ? other.w_1 : THROW_CCE());
  }
  function Char__plus_impl_qi7pgj($this, other) {
    return numberToChar(_get_value__a43j40($this) + other | 0);
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.w_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.x_1 = _Char___init__impl__6a9atx(0);
    this.y_1 = _Char___init__impl__6a9atx(65535);
    this.z_1 = _Char___init__impl__6a9atx(55296);
    this.a1_1 = _Char___init__impl__6a9atx(56319);
    this.b1_1 = _Char___init__impl__6a9atx(56320);
    this.c1_1 = _Char___init__impl__6a9atx(57343);
    this.d1_1 = _Char___init__impl__6a9atx(55296);
    this.e1_1 = _Char___init__impl__6a9atx(57343);
    this.f1_1 = 2;
    this.g1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.w_1 = value;
  }
  protoOf(Char).h1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.w_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.w_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.w_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.w_1);
  };
  function KtList() {
  }
  function Collection() {
  }
  function KtSet() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.q1_1 = name;
    this.r1_1 = ordinal;
  }
  protoOf(Enum).s1 = function (other) {
    return compareTo(this.r1_1, other.r1_1);
  };
  protoOf(Enum).d = function (other) {
    return this.s1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.q1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.t1_1 = new Long(0, -2147483648);
    this.u1_1 = new Long(-1, 2147483647);
    this.v1_1 = 8;
    this.w1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.x1_1 = low;
    this.y1_1 = high;
  }
  protoOf(Long).z1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    return this.z1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function charArray(size) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(size);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === other.y1_1 && _this__u8e3s4.x1_1 === other.x1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.x1_1 ^ l.y1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1 >= 0 ? _this__u8e3s4.x1_1 : 4.294967296E9 + _this__u8e3s4.x1_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === 0 && _this__u8e3s4.x1_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.x1_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.x1_1, ~_this__u8e3s4.y1_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.y1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.y1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 << numBits_0, _this__u8e3s4.y1_1 << numBits_0 | (_this__u8e3s4.x1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.x1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function bitwiseAnd(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.x1_1 & other.x1_1, _this__u8e3s4.y1_1 & other.y1_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.y1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.y1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_5.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_5.c2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.code' call
    // Inline function 'kotlin.js.nativeFill' call
    var element_0 = Char__toInt_impl_vasixd(element);
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element_0, fromIndex, toIndex);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function sort(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      sortArray(_this__u8e3s4);
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int8Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().d2_1, ch);
    var diff = ch - Digit_getInstance().d2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.d2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function uintCompare(v1, v2) {
    return compareTo(v1 ^ -2147483648, v2 ^ -2147483648);
  }
  function uintDivide(v1, v2) {
    // Inline function 'kotlin.UInt.toLong' call
    // Inline function 'kotlin.uintToLong' call
    var value = _UInt___get_data__impl__f0vqqw(v1);
    var tmp = bitwiseAnd(fromInt(value), new Long(-1, 0));
    // Inline function 'kotlin.UInt.toLong' call
    // Inline function 'kotlin.uintToLong' call
    var value_0 = _UInt___get_data__impl__f0vqqw(v2);
    var tmp$ret$2 = bitwiseAnd(fromInt(value_0), new Long(-1, 0));
    // Inline function 'kotlin.toUInt' call
    var this_0 = divide(tmp, tmp$ret$2);
    return _UInt___init__impl__l7qpdl(convertToInt(this_0));
  }
  function ulongToString(value, base) {
    if (compare(value, new Long(0, 0)) >= 0)
      return toString_2(value, base);
    // Inline function 'kotlin.Long.div' call
    var this_0 = shiftRightUnsigned(value, 1);
    var tmp$ret$0 = divide(this_0, fromInt(base));
    var quotient = shiftLeft(tmp$ret$0, 1);
    // Inline function 'kotlin.Long.times' call
    var this_1 = quotient;
    var tmp$ret$1 = multiply(this_1, fromInt(base));
    var rem = subtract(value, tmp$ret$1);
    if (compare(rem, fromInt(base)) >= 0) {
      // Inline function 'kotlin.Long.minus' call
      var this_2 = rem;
      rem = subtract(this_2, fromInt(base));
      // Inline function 'kotlin.Long.plus' call
      var this_3 = quotient;
      quotient = add(this_3, fromInt(1));
    }
    return toString_2(quotient, base) + toString_2(rem, base);
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function terminateCollectionToArray(collectionSize, array) {
    return array;
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function sort_0(_this__u8e3s4) {
    collectionsSort(_this__u8e3s4, naturalOrder());
  }
  function collectionsSort(list, comparator) {
    if (list.j() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.e2(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_5.c2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_5.c2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).f2 = function (element) {
    this.g2();
    var iterator = this.g();
    while (iterator.h()) {
      if (equals(iterator.i(), element)) {
        iterator.h2();
        return true;
      }
    }
    return false;
  };
  protoOf(AbstractMutableCollection).q = function (elements) {
    this.g2();
    var modified = false;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (this.e(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).i2 = function () {
    this.g2();
    var iterator = this.g();
    while (iterator.h()) {
      iterator.i();
      iterator.h2();
    }
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).g2 = function () {
  };
  function IteratorImpl($outer) {
    this.l2_1 = $outer;
    this.j2_1 = 0;
    this.k2_1 = -1;
  }
  protoOf(IteratorImpl).h = function () {
    return this.j2_1 < this.l2_1.j();
  };
  protoOf(IteratorImpl).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.j2_1;
    this.j2_1 = _unary__edvuaz + 1 | 0;
    tmp.k2_1 = _unary__edvuaz;
    return this.l2_1.n(this.k2_1);
  };
  protoOf(IteratorImpl).h2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.k2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.l2_1.n2(this.k2_1);
    this.j2_1 = this.k2_1;
    this.k2_1 = -1;
  };
  function ListIteratorImpl($outer, index) {
    this.r2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_5.s2(index, this.r2_1.j());
    this.j2_1 = index;
  }
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.u2_1 = list;
    this.v2_1 = fromIndex;
    this.w2_1 = 0;
    Companion_instance_5.c2(this.v2_1, toIndex, this.u2_1.j());
    this.w2_1 = toIndex - this.v2_1 | 0;
  }
  protoOf(SubList).x2 = function (index, element) {
    Companion_instance_5.s2(index, this.w2_1);
    this.u2_1.x2(this.v2_1 + index | 0, element);
    this.w2_1 = this.w2_1 + 1 | 0;
  };
  protoOf(SubList).n = function (index) {
    Companion_instance_5.y2(index, this.w2_1);
    return this.u2_1.n(this.v2_1 + index | 0);
  };
  protoOf(SubList).n2 = function (index) {
    Companion_instance_5.y2(index, this.w2_1);
    var result = this.u2_1.n2(this.v2_1 + index | 0);
    this.w2_1 = this.w2_1 - 1 | 0;
    return result;
  };
  protoOf(SubList).e2 = function (index, element) {
    Companion_instance_5.y2(index, this.w2_1);
    return this.u2_1.e2(this.v2_1 + index | 0, element);
  };
  protoOf(SubList).z2 = function (fromIndex, toIndex) {
    this.u2_1.z2(this.v2_1 + fromIndex | 0, this.v2_1 + toIndex | 0);
    this.w2_1 = this.w2_1 - (toIndex - fromIndex | 0) | 0;
  };
  protoOf(SubList).j = function () {
    return this.w2_1;
  };
  protoOf(SubList).g2 = function () {
    return this.u2_1.g2();
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.m2_1 = 0;
  }
  protoOf(AbstractMutableList).e = function (element) {
    this.g2();
    this.x2(this.j(), element);
    return true;
  };
  protoOf(AbstractMutableList).i2 = function () {
    this.g2();
    this.z2(0, this.j());
  };
  protoOf(AbstractMutableList).g = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).i1 = function (element) {
    return this.a3(element) >= 0;
  };
  protoOf(AbstractMutableList).a3 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).p = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).j1 = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).z2 = function (fromIndex, toIndex) {
    var iterator = this.p(fromIndex);
    // Inline function 'kotlin.repeat' call
    var times = toIndex - fromIndex | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        iterator.i();
        iterator.h2();
      }
       while (inductionVariable < times);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.b3(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_5.c3(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.f3_1 = null;
    this.g3_1 = null;
  }
  protoOf(AbstractMutableMap).i2 = function () {
    this.p1().i2();
  };
  protoOf(AbstractMutableMap).i3 = function (key) {
    this.g2();
    var iter = this.p1().g();
    while (iter.h()) {
      var entry = iter.i();
      var k = entry.l1();
      if (equals(key, k)) {
        var value = entry.m1();
        iter.h2();
        return value;
      }
    }
    return null;
  };
  protoOf(AbstractMutableMap).g2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_7.m3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_7.n3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.m_1 = true;
    tmp.o3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.j();
    // Inline function 'kotlin.js.asDynamic' call
    $this.l_1.length = $this.j() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.y2(index, $this.j());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.s2(index, $this.j());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.l_1 = array;
    this.m_1 = false;
  }
  protoOf(ArrayList).j = function () {
    return this.l_1.length;
  };
  protoOf(ArrayList).n = function (index) {
    return this.l_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).e2 = function (index, element) {
    this.g2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.l_1[index];
    this.l_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).e = function (element) {
    this.g2();
    // Inline function 'kotlin.js.asDynamic' call
    this.l_1.push(element);
    this.m2_1 = this.m2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).x2 = function (index, element) {
    this.g2();
    // Inline function 'kotlin.js.asDynamic' call
    this.l_1.splice(insertionRangeCheck(this, index), 0, element);
    this.m2_1 = this.m2_1 + 1 | 0;
  };
  protoOf(ArrayList).q = function (elements) {
    this.g2();
    if (elements.o())
      return false;
    var offset = increaseLength(this, elements.j());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.l_1[offset + index_0 | 0] = item;
    }
    this.m2_1 = this.m2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).n2 = function (index) {
    this.g2();
    rangeCheck(this, index);
    this.m2_1 = this.m2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_1(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.l_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.l_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).f2 = function (element) {
    this.g2();
    var inductionVariable = 0;
    var last = this.l_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (equals(this.l_1[index], element)) {
          // Inline function 'kotlin.js.asDynamic' call
          this.l_1.splice(index, 1);
          this.m2_1 = this.m2_1 + 1 | 0;
          return true;
        }
      }
       while (inductionVariable <= last);
    return false;
  };
  protoOf(ArrayList).z2 = function (fromIndex, toIndex) {
    this.g2();
    this.m2_1 = this.m2_1 + 1 | 0;
    // Inline function 'kotlin.js.asDynamic' call
    this.l_1.splice(fromIndex, toIndex - fromIndex | 0);
  };
  protoOf(ArrayList).i2 = function () {
    this.g2();
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.l_1 = [];
    this.m2_1 = this.m2_1 + 1 | 0;
  };
  protoOf(ArrayList).a3 = function (element) {
    return indexOf(this.l_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.l_1);
  };
  protoOf(ArrayList).p3 = function () {
    return [].slice.call(this.l_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.p3();
  };
  protoOf(ArrayList).g2 = function () {
    if (this.m_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex_0(array), comparator);
    }
  }
  function sortArray(array) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArray$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex_0(array), naturalOrder());
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function sortArray$lambda(a, b) {
    return compareTo(a, b);
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.u3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  protoOf(HashMap).i2 = function () {
    this.u3_1.i2();
  };
  protoOf(HashMap).n1 = function (key) {
    return this.u3_1.w3(key);
  };
  protoOf(HashMap).p1 = function () {
    var tmp0_elvis_lhs = this.v3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.u3_1);
      this.v3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).o1 = function (key) {
    return this.u3_1.o1(key);
  };
  protoOf(HashMap).h3 = function (key, value) {
    return this.u3_1.h3(key, value);
  };
  protoOf(HashMap).i3 = function (key) {
    return this.u3_1.i3(key);
  };
  protoOf(HashMap).j = function () {
    return this.u3_1.j();
  };
  function HashMap() {
    this.v3_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).g = function () {
    return this.y3_1.z3();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.y3_1 = backing;
  }
  protoOf(HashMapEntrySetBase).j = function () {
    return this.y3_1.j();
  };
  protoOf(HashMapEntrySetBase).o = function () {
    return this.y3_1.j() === 0;
  };
  protoOf(HashMapEntrySetBase).a4 = function (element) {
    return this.y3_1.d4(element);
  };
  protoOf(HashMapEntrySetBase).i1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.a4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).i2 = function () {
    return this.y3_1.i2();
  };
  protoOf(HashMapEntrySetBase).b4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).e = function (element) {
    return this.b4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).q = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).c4 = function (element) {
    return this.y3_1.e4(element);
  };
  protoOf(HashMapEntrySetBase).f2 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.c4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).k1 = function (elements) {
    return this.y3_1.f4(elements);
  };
  protoOf(HashMapEntrySetBase).g2 = function () {
    return this.y3_1.g4();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.h4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, $this) {
    HashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).e = function (element) {
    return this.h4_1.h3(element, true) == null;
  };
  protoOf(HashSet).i2 = function () {
    this.h4_1.i2();
  };
  protoOf(HashSet).i1 = function (element) {
    return this.h4_1.w3(element);
  };
  protoOf(HashSet).o = function () {
    return this.h4_1.j() === 0;
  };
  protoOf(HashSet).g = function () {
    return this.h4_1.i4();
  };
  protoOf(HashSet).f2 = function (element) {
    return !(this.h4_1.i3(element) == null);
  };
  protoOf(HashSet).j = function () {
    return this.h4_1.j();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast_0(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.t4_1.q4_1 === $this.v4_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.j4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.m4_1.length;
  }
  function registerModification($this) {
    $this.q4_1 = $this.q4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.o4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.o4_1 | 0;
    var gaps = $this.o4_1 - $this.j() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_5.w4(_get_capacity__a9k9f3($this), minCapacity);
      $this.j4_1 = copyOfUninitializedElements($this.j4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.k4_1;
      tmp.k4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.l4_1 = copyOf_1($this.l4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.k4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.k4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.p4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.k4_1;
    while (i < $this.o4_1) {
      var hash = $this.l4_1[i];
      if (hash >= 0) {
        $this.j4_1[j] = $this.j4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.l4_1[j] = hash;
          $this.m4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.j4_1, j, $this.o4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.o4_1);
    }
    $this.o4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.o4_1 > $this.r4_1) {
      compact($this, false);
    }
    $this.m4_1 = new Int32Array(newHashSize);
    $this.p4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.o4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.j4_1[i]);
    var probesLeft = $this.n4_1;
    while (true) {
      var index = $this.m4_1[hash_0];
      if (index === 0) {
        $this.m4_1[hash_0] = i + 1 | 0;
        $this.l4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.n4_1;
    while (true) {
      var index = $this.m4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.j4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function addKey($this, key) {
    $this.g4();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost_0(imul($this.n4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.m4_1[hash_0];
        if (index === 0) {
          if ($this.o4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.o4_1;
          $this.o4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.j4_1[putIndex] = key;
          $this.l4_1[putIndex] = hash_0;
          $this.m4_1[hash_0] = putIndex + 1 | 0;
          $this.r4_1 = $this.r4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.n4_1)
            $this.n4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.j4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.j4_1, index);
    var tmp0_safe_receiver = $this.k4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.l4_1[index]);
    $this.l4_1[index] = -1;
    $this.r4_1 = $this.r4_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.m4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.n4_1) {
        $this.m4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.m4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.j4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.m4_1[hole] = index;
        $this.l4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals($this, other) {
    return $this.r4_1 === other.j() && $this.f4(other.p1());
  }
  function Companion_3() {
    this.x4_1 = -1640531527;
    this.y4_1 = 8;
    this.z4_1 = 2;
    this.a5_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.b5_1 = map;
    this.c5_1 = 0;
    this.d5_1 = -1;
    this.e5_1 = this.b5_1.q4_1;
    this.f5();
  }
  protoOf(Itr).f5 = function () {
    while (this.c5_1 < this.b5_1.o4_1 && this.b5_1.l4_1[this.c5_1] < 0) {
      this.c5_1 = this.c5_1 + 1 | 0;
    }
  };
  protoOf(Itr).h = function () {
    return this.c5_1 < this.b5_1.o4_1;
  };
  protoOf(Itr).h2 = function () {
    this.g5();
    // Inline function 'kotlin.check' call
    if (!!(this.d5_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.b5_1.g4();
    removeEntryAt(this.b5_1, this.d5_1);
    this.d5_1 = -1;
    this.e5_1 = this.b5_1.q4_1;
  };
  protoOf(Itr).g5 = function () {
    if (!(this.b5_1.q4_1 === this.e5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).i = function () {
    this.g5();
    if (this.c5_1 >= this.b5_1.o4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.c5_1;
    this.c5_1 = _unary__edvuaz + 1 | 0;
    tmp.d5_1 = _unary__edvuaz;
    var result = this.b5_1.j4_1[this.d5_1];
    this.f5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).i = function () {
    this.g5();
    if (this.c5_1 >= this.b5_1.o4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.c5_1;
    this.c5_1 = _unary__edvuaz + 1 | 0;
    tmp.d5_1 = _unary__edvuaz;
    var result = new EntryRef(this.b5_1, this.d5_1);
    this.f5();
    return result;
  };
  protoOf(EntriesItr).p5 = function () {
    if (this.c5_1 >= this.b5_1.o4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.c5_1;
    this.c5_1 = _unary__edvuaz + 1 | 0;
    tmp.d5_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.b5_1.j4_1[this.d5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.b5_1.k4_1)[this.d5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.f5();
    return result;
  };
  protoOf(EntriesItr).q5 = function (sb) {
    if (this.c5_1 >= this.b5_1.o4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.c5_1;
    this.c5_1 = _unary__edvuaz + 1 | 0;
    tmp.d5_1 = _unary__edvuaz;
    var key = this.b5_1.j4_1[this.d5_1];
    if (equals(key, this.b5_1))
      sb.s5('(this Map)');
    else
      sb.r5(key);
    sb.t5(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.b5_1.k4_1)[this.d5_1];
    if (equals(value, this.b5_1))
      sb.s5('(this Map)');
    else
      sb.r5(value);
    this.f5();
  };
  function EntryRef(map, index) {
    this.t4_1 = map;
    this.u4_1 = index;
    this.v4_1 = this.t4_1.q4_1;
  }
  protoOf(EntryRef).l1 = function () {
    checkForComodification(this);
    return this.t4_1.j4_1[this.u4_1];
  };
  protoOf(EntryRef).m1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.t4_1.k4_1)[this.u4_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.l1(), this.l1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.m1(), this.m1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.l1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.m1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.l1()) + '=' + toString_0(this.m1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.j4_1 = keysArray;
    this.k4_1 = valuesArray;
    this.l4_1 = presenceArray;
    this.m4_1 = hashArray;
    this.n4_1 = maxProbeDistance;
    this.o4_1 = length;
    this.p4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.q4_1 = 0;
    this.r4_1 = 0;
    this.s4_1 = false;
  }
  protoOf(InternalHashMap).j = function () {
    return this.r4_1;
  };
  protoOf(InternalHashMap).o1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.k4_1)[index];
  };
  protoOf(InternalHashMap).w3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).h3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).i3 = function (key) {
    this.g4();
    var index = findKey(this, key);
    if (index < 0)
      return null;
    var oldValue = ensureNotNull(this.k4_1)[index];
    removeEntryAt(this, index);
    return oldValue;
  };
  protoOf(InternalHashMap).i2 = function () {
    this.g4();
    var inductionVariable = 0;
    var last = this.o4_1 - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hash = this.l4_1[i];
        if (hash >= 0) {
          this.m4_1[hash] = 0;
          this.l4_1[i] = -1;
        }
      }
       while (!(i === last));
    resetRange(this.j4_1, 0, this.o4_1);
    var tmp0_safe_receiver = this.k4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetRange(tmp0_safe_receiver, 0, this.o4_1);
    }
    this.r4_1 = 0;
    this.o4_1 = 0;
    registerModification(this);
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.z3();
    while (it.h()) {
      result = result + it.p5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.r4_1, 3) | 0);
    sb.s5('{');
    var i = 0;
    var it = this.z3();
    while (it.h()) {
      if (i > 0) {
        sb.s5(', ');
      }
      it.q5(sb);
      i = i + 1 | 0;
    }
    sb.s5('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).g4 = function () {
    if (this.s4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).d4 = function (entry) {
    var index = findKey(this, entry.l1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.k4_1)[index], entry.m1());
  };
  protoOf(InternalHashMap).u5 = function (entry) {
    return this.d4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).e4 = function (entry) {
    this.g4();
    var index = findKey(this, entry.l1());
    if (index < 0)
      return false;
    if (!equals(ensureNotNull(this.k4_1)[index], entry.m1()))
      return false;
    removeEntryAt(this, index);
    return true;
  };
  protoOf(InternalHashMap).i4 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).z3 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).g2 = function () {
    return this.u3_1.g4();
  };
  function LinkedHashMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_1(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_0(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(initialCapacity) {
    return LinkedHashSet_init_$Init$_1(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).g2 = function () {
    return this.h4_1.g4();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function CoroutineImpl(resultContinuation) {
    InterceptedCoroutine.call(this);
    this.d6_1 = resultContinuation;
    this.e6_1 = 0;
    this.f6_1 = 0;
    this.g6_1 = null;
    this.h6_1 = null;
    this.i6_1 = null;
    var tmp = this;
    var tmp0_safe_receiver = this.d6_1;
    tmp.j6_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k6();
  }
  protoOf(CoroutineImpl).k6 = function () {
    return ensureNotNull(this.j6_1);
  };
  protoOf(CoroutineImpl).l6 = function (result) {
    var current = this;
    // Inline function 'kotlin.Result.getOrNull' call
    var currentResult = _Result___get_isFailure__impl__jpiriv(result) ? null : _Result___get_value__impl__bjfvqg(result);
    var currentException = Result__exceptionOrNull_impl_p6xea9(result);
    while (true) {
      // Inline function 'kotlin.with' call
      var $this$with = current;
      if (currentException == null) {
        $this$with.g6_1 = currentResult;
      } else {
        $this$with.e6_1 = $this$with.f6_1;
        $this$with.h6_1 = currentException;
      }
      try {
        var outcome = $this$with.m6();
        if (outcome === get_COROUTINE_SUSPENDED())
          return Unit_instance;
        currentResult = outcome;
        currentException = null;
      } catch ($p) {
        var exception = $p;
        currentResult = null;
        // Inline function 'kotlin.js.unsafeCast' call
        currentException = exception;
      }
      $this$with.o6();
      var completion = ensureNotNull($this$with.d6_1);
      if (completion instanceof CoroutineImpl) {
        current = completion;
      } else {
        if (!(currentException == null)) {
          // Inline function 'kotlin.coroutines.resumeWithException' call
          // Inline function 'kotlin.Companion.failure' call
          var exception_0 = currentException;
          var tmp$ret$5 = _Result___init__impl__xyqfz8(createFailure(exception_0));
          completion.p6(tmp$ret$5);
        } else {
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Companion.success' call
          var value = currentResult;
          var tmp$ret$7 = _Result___init__impl__xyqfz8(value);
          completion.p6(tmp$ret$7);
        }
        return Unit_instance;
      }
    }
  };
  protoOf(CoroutineImpl).p6 = function (result) {
    return this.l6(result);
  };
  function CompletedContinuation() {
  }
  protoOf(CompletedContinuation).k6 = function () {
    // Inline function 'kotlin.error' call
    var message = 'This continuation is already complete';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  };
  protoOf(CompletedContinuation).l6 = function (result) {
    // Inline function 'kotlin.error' call
    var message = 'This continuation is already complete';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  };
  protoOf(CompletedContinuation).p6 = function (result) {
    return this.l6(result);
  };
  protoOf(CompletedContinuation).toString = function () {
    return 'This continuation is already complete';
  };
  var CompletedContinuation_instance;
  function CompletedContinuation_getInstance() {
    return CompletedContinuation_instance;
  }
  function InterceptedCoroutine() {
    this.n6_1 = null;
  }
  protoOf(InterceptedCoroutine).o6 = function () {
    var intercepted = this.n6_1;
    if (!(intercepted == null) && !(intercepted === this)) {
      ensureNotNull(this.k6().q6(Key_instance)).r6(intercepted);
    }
    this.n6_1 = CompletedContinuation_instance;
  };
  function createCoroutineUnintercepted(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlin.coroutines.intrinsics.createCoroutineFromSuspendFunction' call
    return new createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1(completion, _this__u8e3s4, receiver, completion);
  }
  function invokeSuspendSuperTypeWithReceiver(_this__u8e3s4, receiver, completion) {
    throw new NotImplementedError('It is intrinsic method');
  }
  function createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1($completion, $this_createCoroutineUnintercepted, $receiver, $completion$1) {
    this.a7_1 = $this_createCoroutineUnintercepted;
    this.b7_1 = $receiver;
    this.c7_1 = $completion$1;
    CoroutineImpl.call(this, isInterface($completion, Continuation) ? $completion : THROW_CCE());
  }
  protoOf(createCoroutineUnintercepted$$inlined$createCoroutineFromSuspendFunction$1).m6 = function () {
    if (this.h6_1 != null)
      throw this.h6_1;
    // Inline function 'kotlin.js.asDynamic' call
    var a = this.a7_1;
    return typeof a === 'function' ? a(this.b7_1, this.c7_1) : this.a7_1.d7(this.b7_1, this.c7_1);
  };
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function abs_0(n) {
    return n < 0 ? -n | 0 : n;
  }
  var INV_2_26;
  var INV_2_53;
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_0(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function PrimitiveKClassImpl(jClass, givenSimpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.g7_1 = jClass;
    this.h7_1 = givenSimpleName;
    this.i7_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).j7 = function () {
    return this.g7_1;
  };
  protoOf(PrimitiveKClassImpl).equals = function (other) {
    if (!(other instanceof PrimitiveKClassImpl))
      return false;
    return protoOf(KClassImpl).equals.call(this, other) && this.h7_1 === other.h7_1;
  };
  protoOf(PrimitiveKClassImpl).k7 = function () {
    return this.h7_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = equals(this.j7(), other.j7());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.k7();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.k7();
  };
  function NothingKClassImpl() {
  }
  function KProperty1() {
  }
  function CharacterCodingException_init_$Init$($this) {
    CharacterCodingException.call($this, null);
    return $this;
  }
  function CharacterCodingException_init_$Create$() {
    var tmp = CharacterCodingException_init_$Init$(objectCreate(protoOf(CharacterCodingException)));
    captureStack(tmp, CharacterCodingException_init_$Create$);
    return tmp;
  }
  function CharacterCodingException(message) {
    Exception_init_$Init$_0(message, this);
    captureStack(this, CharacterCodingException);
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_1($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0(content, $this) {
    StringBuilder.call($this, toString_1(content));
    return $this;
  }
  function StringBuilder_init_$Create$_0(content) {
    return StringBuilder_init_$Init$_0(content, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_1($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_1() {
    return StringBuilder_init_$Init$_1(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.u_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.u_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.u_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.u_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).t5 = function (value) {
    this.u_1 = this.u_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).f = function (value) {
    this.u_1 = this.u_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).v = function () {
    var reversed = '';
    var index = this.u_1.length - 1 | 0;
    while (index >= 0) {
      var tmp = this.u_1;
      var _unary__edvuaz = index;
      index = _unary__edvuaz - 1 | 0;
      var low = charCodeAt(tmp, _unary__edvuaz);
      if (isLowSurrogate(low) && index >= 0) {
        var tmp_0 = this.u_1;
        var _unary__edvuaz_0 = index;
        index = _unary__edvuaz_0 - 1 | 0;
        var high = charCodeAt(tmp_0, _unary__edvuaz_0);
        if (isHighSurrogate(high)) {
          reversed = reversed + new Char(high) + toString(low);
        } else {
          reversed = reversed + new Char(low) + toString(high);
        }
      } else {
        reversed = reversed + toString(low);
      }
    }
    this.u_1 = reversed;
    return this;
  };
  protoOf(StringBuilder).r5 = function (value) {
    this.u_1 = this.u_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).s5 = function (value) {
    var tmp = this;
    var tmp_0 = this.u_1;
    tmp.u_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.u_1;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isLowSurrogate(_this__u8e3s4) {
    return _Char___init__impl__6a9atx(56320) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(57343) : false;
  }
  function isHighSurrogate(_this__u8e3s4) {
    return _Char___init__impl__6a9atx(55296) <= _this__u8e3s4 ? _this__u8e3s4 <= _Char___init__impl__6a9atx(56319) : false;
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function toString_2(_this__u8e3s4, radix) {
    return toStringImpl(_this__u8e3s4, checkRadix(radix));
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toDoubleOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.takeIf' call
    var this_0 = +_this__u8e3s4;
    var tmp;
    if (!(isNaN_0(this_0) && !isNaN_1(_this__u8e3s4) || (this_0 === 0.0 && isBlank(_this__u8e3s4)))) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function toString_3(_this__u8e3s4, radix) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.toString(checkRadix(radix));
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function isNaN_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    switch (_this__u8e3s4.toLowerCase()) {
      case 'nan':
      case '+nan':
      case '-nan':
        return true;
      default:
        return false;
    }
  }
  function Companion_4() {
    Companion_instance_4 = this;
    this.l7_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.m7_1 = new RegExp('[\\\\$]', 'g');
    this.n7_1 = new RegExp('\\$', 'g');
  }
  protoOf(Companion_4).o7 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.l7_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '\\$&');
  };
  protoOf(Companion_4).p7 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.n7_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '$$$$');
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function concatToString(_this__u8e3s4) {
    _init_properties_stringJs_kt__bg7zye();
    if (_this__u8e3s4.length <= 4096) {
      return String.fromCharCode.apply(null, _this__u8e3s4);
    }
    var result = '';
    var start = 0;
    while (start < _this__u8e3s4.length) {
      var tmp0 = start + 4096 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = _this__u8e3s4.length;
      var end = Math.min(tmp0, b);
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = _this__u8e3s4.subarray(start, end);
      result = result + String.fromCharCode.apply(null, chunk);
      start = end;
    }
    return result;
  }
  function encodeToByteArray(_this__u8e3s4) {
    _init_properties_stringJs_kt__bg7zye();
    return encodeUtf8(_this__u8e3s4, 0, _this__u8e3s4.length, false);
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.q7_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).r7 = function (a, b) {
    return this.q7_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).a2 = function () {
    return this.q7_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Companion_getInstance_4().o7(oldValue), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = Companion_getInstance_4().p7(newValue);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function replace_0(_this__u8e3s4, oldChar, newChar, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Companion_getInstance_4().o7(toString(oldChar)), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = toString(newChar);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function get_REPLACEMENT_BYTE_SEQUENCE() {
    _init_properties_utf8Encoding_kt__9thjs4();
    return REPLACEMENT_BYTE_SEQUENCE;
  }
  var REPLACEMENT_BYTE_SEQUENCE;
  function encodeUtf8(string, startIndex, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(startIndex >= 0 && endIndex <= string.length && startIndex <= endIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var bytes = new Int8Array(imul(endIndex - startIndex | 0, 3));
    var byteIndex = 0;
    var charIndex = startIndex;
    while (charIndex < endIndex) {
      var _unary__edvuaz = charIndex;
      charIndex = _unary__edvuaz + 1 | 0;
      // Inline function 'kotlin.code' call
      var this_0 = charCodeAt(string, _unary__edvuaz);
      var code = Char__toInt_impl_vasixd(this_0);
      if (code < 128) {
        var _unary__edvuaz_0 = byteIndex;
        byteIndex = _unary__edvuaz_0 + 1 | 0;
        bytes[_unary__edvuaz_0] = toByte(code);
      } else if (code < 2048) {
        var _unary__edvuaz_1 = byteIndex;
        byteIndex = _unary__edvuaz_1 + 1 | 0;
        bytes[_unary__edvuaz_1] = toByte(code >> 6 | 192);
        var _unary__edvuaz_2 = byteIndex;
        byteIndex = _unary__edvuaz_2 + 1 | 0;
        bytes[_unary__edvuaz_2] = toByte(code & 63 | 128);
      } else if (code < 55296 || code >= 57344) {
        var _unary__edvuaz_3 = byteIndex;
        byteIndex = _unary__edvuaz_3 + 1 | 0;
        bytes[_unary__edvuaz_3] = toByte(code >> 12 | 224);
        var _unary__edvuaz_4 = byteIndex;
        byteIndex = _unary__edvuaz_4 + 1 | 0;
        bytes[_unary__edvuaz_4] = toByte(code >> 6 & 63 | 128);
        var _unary__edvuaz_5 = byteIndex;
        byteIndex = _unary__edvuaz_5 + 1 | 0;
        bytes[_unary__edvuaz_5] = toByte(code & 63 | 128);
      } else {
        var codePoint = codePointFromSurrogate(string, code, charIndex, endIndex, throwOnMalformed);
        if (codePoint <= 0) {
          var _unary__edvuaz_6 = byteIndex;
          byteIndex = _unary__edvuaz_6 + 1 | 0;
          bytes[_unary__edvuaz_6] = get_REPLACEMENT_BYTE_SEQUENCE()[0];
          var _unary__edvuaz_7 = byteIndex;
          byteIndex = _unary__edvuaz_7 + 1 | 0;
          bytes[_unary__edvuaz_7] = get_REPLACEMENT_BYTE_SEQUENCE()[1];
          var _unary__edvuaz_8 = byteIndex;
          byteIndex = _unary__edvuaz_8 + 1 | 0;
          bytes[_unary__edvuaz_8] = get_REPLACEMENT_BYTE_SEQUENCE()[2];
        } else {
          var _unary__edvuaz_9 = byteIndex;
          byteIndex = _unary__edvuaz_9 + 1 | 0;
          bytes[_unary__edvuaz_9] = toByte(codePoint >> 18 | 240);
          var _unary__edvuaz_10 = byteIndex;
          byteIndex = _unary__edvuaz_10 + 1 | 0;
          bytes[_unary__edvuaz_10] = toByte(codePoint >> 12 & 63 | 128);
          var _unary__edvuaz_11 = byteIndex;
          byteIndex = _unary__edvuaz_11 + 1 | 0;
          bytes[_unary__edvuaz_11] = toByte(codePoint >> 6 & 63 | 128);
          var _unary__edvuaz_12 = byteIndex;
          byteIndex = _unary__edvuaz_12 + 1 | 0;
          bytes[_unary__edvuaz_12] = toByte(codePoint & 63 | 128);
          charIndex = charIndex + 1 | 0;
        }
      }
    }
    return bytes.length === byteIndex ? bytes : copyOf_0(bytes, byteIndex);
  }
  function codePointFromSurrogate(string, high, index, endIndex, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if (!(55296 <= high ? high <= 56319 : false) || index >= endIndex) {
      return malformed(0, index, throwOnMalformed);
    }
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(string, index);
    var low = Char__toInt_impl_vasixd(this_0);
    if (!(56320 <= low ? low <= 57343 : false)) {
      return malformed(0, index, throwOnMalformed);
    }
    return 65536 + ((high & 1023) << 10) | 0 | low & 1023;
  }
  function malformed(size, index, throwOnMalformed) {
    _init_properties_utf8Encoding_kt__9thjs4();
    if (throwOnMalformed)
      throw new CharacterCodingException('Malformed sequence starting at ' + (index - 1 | 0));
    return -size | 0;
  }
  var properties_initialized_utf8Encoding_kt_eee1vq;
  function _init_properties_utf8Encoding_kt__9thjs4() {
    if (!properties_initialized_utf8Encoding_kt_eee1vq) {
      properties_initialized_utf8Encoding_kt_eee1vq = true;
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT_BYTE_SEQUENCE = new Int8Array([-17, -65, -67]);
    }
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).i1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.g();
      while (_iterator__ex2g4s.h()) {
        var element_0 = _iterator__ex2g4s.i();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).k1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.i1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).o = function () {
    return this.j() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function tryToComputeNext($this) {
    $this.s7_1 = 3;
    $this.u7();
    return $this.s7_1 === 1;
  }
  function AbstractIterator() {
    this.s7_1 = 0;
    this.t7_1 = null;
  }
  protoOf(AbstractIterator).h = function () {
    var tmp;
    switch (this.s7_1) {
      case 2:
        tmp = false;
        break;
      case 1:
        tmp = true;
        break;
      case 0:
        tmp = tryToComputeNext(this);
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('hasNext called when the iterator is in the FAILED state.');
    }
    return tmp;
  };
  protoOf(AbstractIterator).i = function () {
    if (this.s7_1 === 1) {
      this.s7_1 = 0;
      return this.t7_1;
    }
    if (this.s7_1 === 2 || !tryToComputeNext(this)) {
      throw NoSuchElementException_init_$Create$();
    }
    this.s7_1 = 0;
    return this.t7_1;
  };
  protoOf(AbstractIterator).v7 = function (value) {
    this.t7_1 = value;
    this.s7_1 = 1;
  };
  protoOf(AbstractIterator).w7 = function () {
    this.s7_1 = 2;
  };
  function SubList_0(list, fromIndex, toIndex) {
    AbstractList.call(this);
    this.x7_1 = list;
    this.y7_1 = fromIndex;
    this.z7_1 = 0;
    Companion_instance_5.c2(this.y7_1, toIndex, this.x7_1.j());
    this.z7_1 = toIndex - this.y7_1 | 0;
  }
  protoOf(SubList_0).n = function (index) {
    Companion_instance_5.y2(index, this.z7_1);
    return this.x7_1.n(this.y7_1 + index | 0);
  };
  protoOf(SubList_0).j = function () {
    return this.z7_1;
  };
  protoOf(SubList_0).j1 = function (fromIndex, toIndex) {
    Companion_instance_5.c2(fromIndex, toIndex, this.z7_1);
    return new SubList_0(this.x7_1, this.y7_1 + fromIndex | 0, this.y7_1 + toIndex | 0);
  };
  function IteratorImpl_0($outer) {
    this.b8_1 = $outer;
    this.a8_1 = 0;
  }
  protoOf(IteratorImpl_0).h = function () {
    return this.a8_1 < this.b8_1.j();
  };
  protoOf(IteratorImpl_0).i = function () {
    if (!this.h())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.a8_1;
    this.a8_1 = _unary__edvuaz + 1 | 0;
    return this.b8_1.n(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.e8_1 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_5.s2(index, this.e8_1.j());
    this.a8_1 = index;
  }
  function Companion_5() {
    this.b2_1 = 2147483639;
  }
  protoOf(Companion_5).y2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).s2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).c2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_5).w4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_5).c3 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var e = _iterator__ex2g4s.i();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_5).b3 = function (c, other) {
    if (!(c.j() === other.j()))
      return false;
    var otherIterator = other.g();
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var elem = _iterator__ex2g4s.i();
      var elemOther = otherIterator.i();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).g = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).p = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).j1 = function (fromIndex, toIndex) {
    return new SubList_0(this, fromIndex, toIndex);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.b3(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_5.c3(this);
  };
  function toString_4($this, entry) {
    return toString_5($this, entry.l1()) + '=' + toString_5($this, entry.m1());
  }
  function toString_5($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.p1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (equals(element.l1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_6() {
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_4(this$0, it);
    };
  }
  function AbstractMap() {
    this.j3_1 = null;
    this.k3_1 = null;
  }
  protoOf(AbstractMap).n1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).l3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.l1();
    var value = entry.m1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).o1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).n1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.j() === other.j()))
      return false;
    var tmp0 = other.p1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (!this.l3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).o1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.p1());
  };
  protoOf(AbstractMap).j = function () {
    return this.p1().j();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.p1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_7() {
  }
  protoOf(Companion_7).n3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_7).m3 = function (c, other) {
    if (!(c.j() === other.j()))
      return false;
    return c.k1(other);
  };
  var Companion_instance_7;
  function Companion_getInstance_7() {
    return Companion_instance_7;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.o()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.j();
    var destination = Array(size);
    var iterator = collection.g();
    var index = 0;
    while (iterator.h()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.i();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.j() - 1 | 0);
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.j() - 1 | 0;
  }
  function mutableListOf(elements) {
    var tmp;
    if (elements.length === 0) {
      tmp = ArrayList_init_$Create$();
    } else {
      // Inline function 'kotlin.collections.asArrayList' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = new ArrayList(elements);
    }
    return tmp;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.j()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.n(0));
      default:
        return _this__u8e3s4;
    }
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.f8_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.o();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).j = function () {
    return 0;
  };
  protoOf(EmptyList).o = function () {
    return true;
  };
  protoOf(EmptyList).n = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).g = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).p = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).j1 = function (fromIndex, toIndex) {
    if (fromIndex === 0 && toIndex === 0)
      return this;
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).h = function () {
    return false;
  };
  protoOf(EmptyIterator).i = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function flatten(_this__u8e3s4) {
    var result = ArrayList_init_$Create$();
    var _iterator__ex2g4s = _this__u8e3s4.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      addAll(result, element);
    }
    return result;
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.j();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.q(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        if (_this__u8e3s4.e(item))
          result = true;
      }
      return result;
    }
  }
  function IntIterator() {
  }
  protoOf(IntIterator).i = function () {
    return this.g8();
  };
  function iterator(block) {
    var iterator = new SequenceBuilderIterator();
    iterator.k8_1 = createCoroutineUnintercepted(block, iterator, iterator);
    return iterator;
  }
  function SequenceScope() {
  }
  function nextNotReady($this) {
    if (!$this.h())
      throw NoSuchElementException_init_$Create$();
    else
      return $this.i();
  }
  function exceptionalState($this) {
    switch ($this.h8_1) {
      case 4:
        return NoSuchElementException_init_$Create$();
      case 5:
        return IllegalStateException_init_$Create$_0('Iterator has failed.');
      default:
        return IllegalStateException_init_$Create$_0('Unexpected state of the iterator: ' + $this.h8_1);
    }
  }
  function SequenceBuilderIterator() {
    SequenceScope.call(this);
    this.h8_1 = 0;
    this.i8_1 = null;
    this.j8_1 = null;
    this.k8_1 = null;
  }
  protoOf(SequenceBuilderIterator).h = function () {
    while (true) {
      switch (this.h8_1) {
        case 0:
          break;
        case 1:
          if (ensureNotNull(this.j8_1).h()) {
            this.h8_1 = 2;
            return true;
          } else {
            this.j8_1 = null;
          }

          break;
        case 4:
          return false;
        case 3:
        case 2:
          return true;
        default:
          throw exceptionalState(this);
      }
      this.h8_1 = 5;
      var step = ensureNotNull(this.k8_1);
      this.k8_1 = null;
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Companion.success' call
      var tmp$ret$1 = _Result___init__impl__xyqfz8(Unit_instance);
      step.p6(tmp$ret$1);
    }
  };
  protoOf(SequenceBuilderIterator).i = function () {
    switch (this.h8_1) {
      case 0:
      case 1:
        return nextNotReady(this);
      case 2:
        this.h8_1 = 1;
        return ensureNotNull(this.j8_1).i();
      case 3:
        this.h8_1 = 0;
        var result = this.i8_1;
        this.i8_1 = null;
        return result;
      default:
        throw exceptionalState(this);
    }
  };
  protoOf(SequenceBuilderIterator).l8 = function (value, $completion) {
    this.i8_1 = value;
    this.h8_1 = 3;
    this.k8_1 = $completion;
    return get_COROUTINE_SUSPENDED();
  };
  protoOf(SequenceBuilderIterator).m8 = function (result) {
    // Inline function 'kotlin.getOrThrow' call
    throwOnFailure(result);
    _Result___get_value__impl__bjfvqg(result);
    this.h8_1 = 4;
  };
  protoOf(SequenceBuilderIterator).p6 = function (result) {
    return this.m8(result);
  };
  protoOf(SequenceBuilderIterator).k6 = function () {
    return EmptyCoroutineContext_getInstance();
  };
  function setOf_0(elements) {
    return toSet(elements);
  }
  function emptySet() {
    return EmptySet_getInstance();
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.n8_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.o();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).j = function () {
    return 0;
  };
  protoOf(EmptySet).o = function () {
    return true;
  };
  protoOf(EmptySet).o8 = function (element) {
    return false;
  };
  protoOf(EmptySet).i1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.o8(tmp);
  };
  protoOf(EmptySet).p8 = function (elements) {
    return elements.o();
  };
  protoOf(EmptySet).k1 = function (elements) {
    return this.p8(elements);
  };
  protoOf(EmptySet).g = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function checkWindowSizeStep(size, step) {
    // Inline function 'kotlin.require' call
    if (!(size > 0 && step > 0)) {
      var message = !(size === step) ? 'Both size ' + size + ' and step ' + step + ' must be greater than zero.' : 'size ' + size + ' must be greater than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  function windowedIterator(iterator_0, size, step, partialWindows, reuseBuffer) {
    if (!iterator_0.h())
      return EmptyIterator_instance;
    return iterator(windowedIterator$slambda_0(size, step, iterator_0, reuseBuffer, partialWindows, null));
  }
  function RingBuffer_init_$Init$(capacity, $this) {
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp$ret$0 = Array(capacity);
    RingBuffer.call($this, tmp$ret$0, 0);
    return $this;
  }
  function RingBuffer_init_$Create$(capacity) {
    return RingBuffer_init_$Init$(capacity, objectCreate(protoOf(RingBuffer)));
  }
  function RingBuffer$iterator$1(this$0) {
    this.u8_1 = this$0;
    AbstractIterator.call(this);
    this.s8_1 = this$0.y8_1;
    this.t8_1 = this$0.x8_1;
  }
  protoOf(RingBuffer$iterator$1).u7 = function () {
    if (this.s8_1 === 0) {
      this.w7();
    } else {
      this.v7(this.u8_1.v8_1[this.t8_1]);
      var tmp = this;
      var tmp0 = this.u8_1;
      // Inline function 'kotlin.collections.RingBuffer.forward' call
      tmp.t8_1 = (this.t8_1 + 1 | 0) % tmp0.w8_1 | 0;
      this.s8_1 = this.s8_1 - 1 | 0;
    }
  };
  function RingBuffer(buffer, filledSize) {
    AbstractList.call(this);
    this.v8_1 = buffer;
    // Inline function 'kotlin.require' call
    if (!(filledSize >= 0)) {
      var message = 'ring buffer filled size should not be negative but it is ' + filledSize;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.require' call
    if (!(filledSize <= this.v8_1.length)) {
      var message_0 = 'ring buffer filled size: ' + filledSize + ' cannot be larger than the buffer size: ' + this.v8_1.length;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
    }
    this.w8_1 = this.v8_1.length;
    this.x8_1 = 0;
    this.y8_1 = filledSize;
  }
  protoOf(RingBuffer).j = function () {
    return this.y8_1;
  };
  protoOf(RingBuffer).n = function (index) {
    Companion_instance_5.y2(index, this.y8_1);
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    var tmp$ret$0 = (this.x8_1 + index | 0) % this.w8_1 | 0;
    return this.v8_1[tmp$ret$0];
  };
  protoOf(RingBuffer).z8 = function () {
    return this.y8_1 === this.w8_1;
  };
  protoOf(RingBuffer).g = function () {
    return new RingBuffer$iterator$1(this);
  };
  protoOf(RingBuffer).a9 = function (array) {
    var tmp;
    if (array.length < this.y8_1) {
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = this.y8_1;
      tmp = copyOf(array, newSize);
    } else {
      tmp = isArray(array) ? array : THROW_CCE();
    }
    var result = tmp;
    var size = this.y8_1;
    var widx = 0;
    var idx = this.x8_1;
    while (widx < size && idx < this.w8_1) {
      result[widx] = this.v8_1[idx];
      widx = widx + 1 | 0;
      idx = idx + 1 | 0;
    }
    idx = 0;
    while (widx < size) {
      result[widx] = this.v8_1[idx];
      widx = widx + 1 | 0;
      idx = idx + 1 | 0;
    }
    var tmp_0 = terminateCollectionToArray(size, result);
    return isArray(tmp_0) ? tmp_0 : THROW_CCE();
  };
  protoOf(RingBuffer).p3 = function () {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.y8_1;
    var tmp$ret$0 = Array(size);
    return this.a9(tmp$ret$0);
  };
  protoOf(RingBuffer).toArray = function () {
    return this.p3();
  };
  protoOf(RingBuffer).b9 = function (maxCapacity) {
    var newCapacity = coerceAtMost_0((this.w8_1 + (this.w8_1 >> 1) | 0) + 1 | 0, maxCapacity);
    var tmp;
    if (this.x8_1 === 0) {
      // Inline function 'kotlin.collections.copyOf' call
      var this_0 = this.v8_1;
      tmp = copyOf(this_0, newCapacity);
    } else {
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp$ret$1 = Array(newCapacity);
      tmp = this.a9(tmp$ret$1);
    }
    var newBuffer = tmp;
    return new RingBuffer(newBuffer, this.y8_1);
  };
  protoOf(RingBuffer).c9 = function (element) {
    if (this.z8()) {
      throw IllegalStateException_init_$Create$_0('ring buffer is full');
    }
    // Inline function 'kotlin.collections.RingBuffer.forward' call
    var tmp$ret$0 = (this.x8_1 + this.y8_1 | 0) % this.w8_1 | 0;
    this.v8_1[tmp$ret$0] = element;
    this.y8_1 = this.y8_1 + 1 | 0;
  };
  protoOf(RingBuffer).d9 = function (n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = "n shouldn't be negative but it is " + n;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.require' call
    if (!(n <= this.y8_1)) {
      var message_0 = "n shouldn't be greater than the buffer size: n = " + n + ', size = ' + this.y8_1;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message_0));
    }
    if (n > 0) {
      var start = this.x8_1;
      // Inline function 'kotlin.collections.RingBuffer.forward' call
      var end = (start + n | 0) % this.w8_1 | 0;
      if (start > end) {
        fill(this.v8_1, null, start, this.w8_1);
        fill(this.v8_1, null, 0, end);
      } else {
        fill(this.v8_1, null, start, end);
      }
      this.x8_1 = end;
      this.y8_1 = this.y8_1 - n | 0;
    }
  };
  function windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
    this.m9_1 = $size;
    this.n9_1 = $step;
    this.o9_1 = $iterator;
    this.p9_1 = $reuseBuffer;
    this.q9_1 = $partialWindows;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(windowedIterator$slambda).z9 = function ($this$iterator, $completion) {
    var tmp = this.aa($this$iterator, $completion);
    tmp.g6_1 = Unit_instance;
    tmp.h6_1 = null;
    return tmp.m6();
  };
  protoOf(windowedIterator$slambda).d7 = function (p1, $completion) {
    return this.z9(p1 instanceof SequenceScope ? p1 : THROW_CCE(), $completion);
  };
  protoOf(windowedIterator$slambda).m6 = function () {
    var suspendResult = this.g6_1;
    $sm: do
      try {
        var tmp = this.e6_1;
        switch (tmp) {
          case 0:
            this.f6_1 = 21;
            var bufferInitialCapacity = coerceAtMost_0(this.m9_1, 1024);
            this.u9_1 = this.n9_1 - this.m9_1 | 0;
            if (this.u9_1 >= 0) {
              this.s9_1 = ArrayList_init_$Create$_0(bufferInitialCapacity);
              this.t9_1 = 0;
              var tmp_0 = this;
              tmp_0.w9_1 = this.o9_1;
              this.e6_1 = 12;
              continue $sm;
            } else {
              this.x9_1 = RingBuffer_init_$Create$(bufferInitialCapacity);
              var tmp_1 = this;
              tmp_1.y9_1 = this.o9_1;
              this.e6_1 = 1;
              continue $sm;
            }

          case 1:
            if (!this.y9_1.h()) {
              this.e6_1 = 5;
              continue $sm;
            }

            var e = this.y9_1.i();
            this.x9_1.c9(e);
            if (this.x9_1.z8()) {
              if (this.x9_1.y8_1 < this.m9_1) {
                this.x9_1 = this.x9_1.b9(this.m9_1);
                this.e6_1 = 1;
                continue $sm;
              } else {
                this.e6_1 = 2;
                continue $sm;
              }
            } else {
              this.e6_1 = 4;
              continue $sm;
            }

          case 2:
            this.e6_1 = 3;
            suspendResult = this.r9_1.l8(this.p9_1 ? this.x9_1 : ArrayList_init_$Create$_1(this.x9_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.x9_1.d9(this.n9_1);
            this.e6_1 = 4;
            continue $sm;
          case 4:
            this.e6_1 = 1;
            continue $sm;
          case 5:
            if (this.q9_1) {
              this.e6_1 = 6;
              continue $sm;
            } else {
              this.e6_1 = 11;
              continue $sm;
            }

          case 6:
            if (!(this.x9_1.y8_1 > this.n9_1)) {
              this.e6_1 = 8;
              continue $sm;
            }

            this.e6_1 = 7;
            suspendResult = this.r9_1.l8(this.p9_1 ? this.x9_1 : ArrayList_init_$Create$_1(this.x9_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            this.x9_1.d9(this.n9_1);
            this.e6_1 = 6;
            continue $sm;
          case 8:
            if (!this.x9_1.o()) {
              this.e6_1 = 9;
              suspendResult = this.r9_1.l8(this.x9_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.e6_1 = 10;
              continue $sm;
            }

          case 9:
            this.e6_1 = 10;
            continue $sm;
          case 10:
            this.e6_1 = 11;
            continue $sm;
          case 11:
            this.e6_1 = 20;
            continue $sm;
          case 12:
            if (!this.w9_1.h()) {
              this.e6_1 = 16;
              continue $sm;
            }

            this.v9_1 = this.w9_1.i();
            if (this.t9_1 > 0) {
              this.t9_1 = this.t9_1 - 1 | 0;
              this.e6_1 = 12;
              continue $sm;
            } else {
              this.e6_1 = 13;
              continue $sm;
            }

          case 13:
            this.s9_1.e(this.v9_1);
            if (this.s9_1.j() === this.m9_1) {
              this.e6_1 = 14;
              suspendResult = this.r9_1.l8(this.s9_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.e6_1 = 15;
              continue $sm;
            }

          case 14:
            if (this.p9_1) {
              this.s9_1.i2();
            } else
              this.s9_1 = ArrayList_init_$Create$_0(this.m9_1);
            this.t9_1 = this.u9_1;
            this.e6_1 = 15;
            continue $sm;
          case 15:
            this.e6_1 = 12;
            continue $sm;
          case 16:
            if (!this.s9_1.o()) {
              if (this.q9_1 || this.s9_1.j() === this.m9_1) {
                this.e6_1 = 17;
                suspendResult = this.r9_1.l8(this.s9_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.e6_1 = 18;
                continue $sm;
              }
            } else {
              this.e6_1 = 19;
              continue $sm;
            }

          case 17:
            this.e6_1 = 18;
            continue $sm;
          case 18:
            this.e6_1 = 19;
            continue $sm;
          case 19:
            this.e6_1 = 20;
            continue $sm;
          case 20:
            return Unit_instance;
          case 21:
            throw this.h6_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.f6_1 === 21) {
          throw e_0;
        } else {
          this.e6_1 = this.f6_1;
          this.h6_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(windowedIterator$slambda).aa = function ($this$iterator, completion) {
    var i = new windowedIterator$slambda(this.m9_1, this.n9_1, this.o9_1, this.p9_1, this.q9_1, completion);
    i.r9_1 = $this$iterator;
    return i;
  };
  function windowedIterator$slambda_0($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation) {
    var i = new windowedIterator$slambda($size, $step, $iterator, $reuseBuffer, $partialWindows, resultContinuation);
    return constructCallableReference(function ($this$iterator, $completion) {
      return i.z9($this$iterator, $completion);
    }, 1);
  }
  function compareValues(a, b) {
    if (a == null)
      return b == null ? 0 : -1;
    if (b == null)
      return 1;
    return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function naturalOrder() {
    var tmp = NaturalOrderComparator_instance;
    return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
  }
  function NaturalOrderComparator() {
  }
  protoOf(NaturalOrderComparator).ba = function (a, b) {
    return compareTo(a, b);
  };
  protoOf(NaturalOrderComparator).compare = function (a, b) {
    var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
    return this.ba(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
  };
  var NaturalOrderComparator_instance;
  function NaturalOrderComparator_getInstance() {
    return NaturalOrderComparator_instance;
  }
  function Continuation() {
  }
  function Key() {
  }
  var Key_instance;
  function Key_getInstance() {
    return Key_instance;
  }
  function ContinuationInterceptor() {
  }
  function EmptyCoroutineContext() {
    EmptyCoroutineContext_instance = this;
    this.ca_1 = new Long(0, 0);
  }
  protoOf(EmptyCoroutineContext).q6 = function (key) {
    return null;
  };
  protoOf(EmptyCoroutineContext).hashCode = function () {
    return 0;
  };
  protoOf(EmptyCoroutineContext).toString = function () {
    return 'EmptyCoroutineContext';
  };
  var EmptyCoroutineContext_instance;
  function EmptyCoroutineContext_getInstance() {
    if (EmptyCoroutineContext_instance == null)
      new EmptyCoroutineContext();
    return EmptyCoroutineContext_instance;
  }
  function get_COROUTINE_SUSPENDED() {
    return CoroutineSingletons_COROUTINE_SUSPENDED_getInstance();
  }
  var CoroutineSingletons_COROUTINE_SUSPENDED_instance;
  var CoroutineSingletons_UNDECIDED_instance;
  var CoroutineSingletons_RESUMED_instance;
  var CoroutineSingletons_entriesInitialized;
  function CoroutineSingletons_initEntries() {
    if (CoroutineSingletons_entriesInitialized)
      return Unit_instance;
    CoroutineSingletons_entriesInitialized = true;
    CoroutineSingletons_COROUTINE_SUSPENDED_instance = new CoroutineSingletons('COROUTINE_SUSPENDED', 0);
    CoroutineSingletons_UNDECIDED_instance = new CoroutineSingletons('UNDECIDED', 1);
    CoroutineSingletons_RESUMED_instance = new CoroutineSingletons('RESUMED', 2);
  }
  function CoroutineSingletons(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function CoroutineSingletons_COROUTINE_SUSPENDED_getInstance() {
    CoroutineSingletons_initEntries();
    return CoroutineSingletons_COROUTINE_SUSPENDED_instance;
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.da_1 = entries;
  }
  protoOf(EnumEntriesList).j = function () {
    return this.da_1.length;
  };
  protoOf(EnumEntriesList).n = function (index) {
    Companion_instance_5.y2(index, this.da_1.length);
    return this.da_1[index];
  };
  protoOf(EnumEntriesList).ea = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.da_1, element.r1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).i1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.ea(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.fa_1 = defaultPlatformRandom();
  }
  protoOf(Default).ga = function (bitCount) {
    return this.fa_1.ga(bitCount);
  };
  protoOf(Default).g8 = function () {
    return this.fa_1.g8();
  };
  protoOf(Default).ha = function () {
    return this.fa_1.ha();
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).g8 = function () {
    return this.ga(32);
  };
  protoOf(Random).ha = function () {
    return this.ga(24) / 16777216;
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function checkInvariants($this) {
    // Inline function 'kotlin.require' call
    if (!!(($this.ia_1 | $this.ja_1 | $this.ka_1 | $this.la_1 | $this.ma_1) === 0)) {
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  function Companion_8() {
    Companion_instance_8 = this;
    this.oa_1 = new Long(0, 0);
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    if (Companion_instance_8 == null)
      new Companion_8();
    return Companion_instance_8;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_8();
    Random.call(this);
    this.ia_1 = x;
    this.ja_1 = y;
    this.ka_1 = z;
    this.la_1 = w;
    this.ma_1 = v;
    this.na_1 = addend;
    checkInvariants(this);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.g8();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).g8 = function () {
    var t = this.ia_1;
    t = t ^ (t >>> 2 | 0);
    this.ia_1 = this.ja_1;
    this.ja_1 = this.ka_1;
    this.ka_1 = this.la_1;
    var v0 = this.ma_1;
    this.la_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.ma_1 = t;
    this.na_1 = this.na_1 + 362437 | 0;
    return t + this.na_1 | 0;
  };
  protoOf(XorWowRandom).ga = function (bitCount) {
    return takeUpperBits(this.g8(), bitCount);
  };
  function Companion_9() {
    Companion_instance_9 = this;
    this.r_1 = new IntRange(1, 0);
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 == null)
      new Companion_9();
    return Companion_instance_9;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_9();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).sa = function () {
    return this.ta_1;
  };
  protoOf(IntRange).wa = function () {
    return this.ua_1;
  };
  protoOf(IntRange).o = function () {
    return this.ta_1 > this.ua_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.o() && other.o() || (this.ta_1 === other.ta_1 && this.ua_1 === other.ua_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.o() ? -1 : imul(31, this.ta_1) + this.ua_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.ta_1 + '..' + this.ua_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.xa_1 = step;
    this.ya_1 = last;
    this.za_1 = this.xa_1 > 0 ? first <= last : first >= last;
    this.ab_1 = this.za_1 ? first : this.ya_1;
  }
  protoOf(IntProgressionIterator).h = function () {
    return this.za_1;
  };
  protoOf(IntProgressionIterator).g8 = function () {
    var value = this.ab_1;
    if (value === this.ya_1) {
      if (!this.za_1)
        throw NoSuchElementException_init_$Create$();
      this.za_1 = false;
    } else {
      this.ab_1 = this.ab_1 + this.xa_1 | 0;
    }
    return value;
  };
  function Companion_10() {
  }
  protoOf(Companion_10).s = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_10;
  function Companion_getInstance_10() {
    return Companion_instance_10;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.ta_1 = start;
    this.ua_1 = getProgressionLastElement(start, endInclusive, step);
    this.va_1 = step;
  }
  protoOf(IntProgression).g = function () {
    return new IntProgressionIterator(this.ta_1, this.ua_1, this.va_1);
  };
  protoOf(IntProgression).o = function () {
    return this.va_1 > 0 ? this.ta_1 > this.ua_1 : this.ta_1 < this.ua_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.o() && other.o() || (this.ta_1 === other.ta_1 && this.ua_1 === other.ua_1 && this.va_1 === other.va_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.o() ? -1 : imul(31, imul(31, this.ta_1) + this.ua_1 | 0) + this.va_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.va_1 > 0 ? '' + this.ta_1 + '..' + this.ua_1 + ' step ' + this.va_1 : '' + this.ta_1 + ' downTo ' + this.ua_1 + ' step ' + (-this.va_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.f(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.f(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.t5(element.w_1);
        else {
          _this__u8e3s4.f(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function trimIndent(_this__u8e3s4) {
    return replaceIndent(_this__u8e3s4, '');
  }
  function replaceIndent(_this__u8e3s4, newIndent) {
    newIndent = newIndent === VOID ? '' : newIndent;
    var lines_0 = lines(_this__u8e3s4);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = lines_0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(element)) {
        destination.e(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      var tmp$ret$6 = indentWidth(item);
      destination_0.e(tmp$ret$6);
    }
    var tmp0_elvis_lhs = minOrNull_0(destination_0);
    var minCommonIndent = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
    var tmp2 = _this__u8e3s4.length + imul(newIndent.length, lines_0.j()) | 0;
    // Inline function 'kotlin.text.reindent' call
    var indentAddFunction = getIndentFunction(newIndent);
    var lastIndex = get_lastIndex_1(lines_0);
    // Inline function 'kotlin.collections.mapIndexedNotNull' call
    // Inline function 'kotlin.collections.mapIndexedNotNullTo' call
    var destination_1 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_1 = lines_0.g();
    while (_iterator__ex2g4s_1.h()) {
      var item_0 = _iterator__ex2g4s_1.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      var tmp;
      if ((index_0 === 0 || index_0 === lastIndex) && isBlank(item_0)) {
        tmp = null;
      } else {
        var tmp0_safe_receiver = drop_0(item_0, minCommonIndent);
        var tmp_0;
        if (tmp0_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_0 = indentAddFunction(tmp0_safe_receiver);
        }
        var tmp1_elvis_lhs = tmp_0;
        tmp = tmp1_elvis_lhs == null ? item_0 : tmp1_elvis_lhs;
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_1.e(tmp0_safe_receiver_0);
      }
    }
    return joinTo_0(destination_1, StringBuilder_init_$Create$(tmp2), '\n').toString();
  }
  function indentWidth(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.indexOfFirst' call
      var inductionVariable = 0;
      var last = charSequenceLength(_this__u8e3s4) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charSequenceGet(_this__u8e3s4, index);
          if (!isWhitespace(it)) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    // Inline function 'kotlin.let' call
    var it_0 = tmp$ret$0;
    return it_0 === -1 ? _this__u8e3s4.length : it_0;
  }
  function getIndentFunction(indent) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(indent) === 0) {
      tmp = getIndentFunction$lambda;
    } else {
      tmp = getIndentFunction$lambda_0(indent);
    }
    return tmp;
  }
  function getIndentFunction$lambda(line) {
    return line;
  }
  function getIndentFunction$lambda_0($indent) {
    return function (line) {
      return $indent + line;
    };
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function lines(_this__u8e3s4) {
    return toList_0(lineSequence(_this__u8e3s4));
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      var delimiter = delimiters[0];
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(delimiter) > 0) {
        return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
      }
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$3 = substring_1(_this__u8e3s4, item);
      destination.e(tmp$ret$3);
    }
    return destination;
  }
  function padEnd(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padEnd_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function removePrefix(_this__u8e3s4, prefix) {
    if (startsWith_0(_this__u8e3s4, prefix)) {
      return substring_0(_this__u8e3s4, charSequenceLength(prefix));
    }
    return _this__u8e3s4;
  }
  function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_0(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
  }
  function lineSequence(_this__u8e3s4) {
    // Inline function 'kotlin.sequences.Sequence' call
    return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost_0(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.e(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.j() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.e(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    var delimitersList = asList(delimiters);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.sa(), range.wa() + 1 | 0));
  }
  function padEnd_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    sb.f(_this__u8e3s4);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.t5(padChar);
      }
       while (!(i === last));
    return sb;
  }
  function startsWith_0(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (!ignoreCase) {
      tmp_0 = typeof _this__u8e3s4 === 'string';
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = typeof prefix === 'string';
    } else {
      tmp = false;
    }
    if (tmp)
      return startsWith(_this__u8e3s4, prefix);
    else {
      return regionMatchesImpl(_this__u8e3s4, 0, prefix, 0, charSequenceLength(prefix), ignoreCase);
    }
  }
  function trim(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function isBlank(_this__u8e3s4) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.all' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(_this__u8e3s4)) {
        var element = charSequenceGet(_this__u8e3s4, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!isWhitespace(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function State() {
    this.bb_1 = 0;
    this.cb_1 = 1;
    this.db_1 = 2;
  }
  var State_instance;
  function State_getInstance() {
    return State_instance;
  }
  function LinesIterator(string) {
    this.eb_1 = string;
    this.fb_1 = 0;
    this.gb_1 = 0;
    this.hb_1 = 0;
    this.ib_1 = 0;
  }
  protoOf(LinesIterator).h = function () {
    if (!(this.fb_1 === 0)) {
      return this.fb_1 === 1;
    }
    if (this.ib_1 < 0) {
      this.fb_1 = 2;
      return false;
    }
    var _delimiterLength = -1;
    var _delimiterStartIndex = charSequenceLength(this.eb_1);
    var inductionVariable = this.gb_1;
    var last = charSequenceLength(this.eb_1);
    if (inductionVariable < last)
      $l$loop: do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = charSequenceGet(this.eb_1, idx);
        if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
          _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.eb_1) && charSequenceGet(this.eb_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
          _delimiterStartIndex = idx;
          break $l$loop;
        }
      }
       while (inductionVariable < last);
    this.fb_1 = 1;
    this.ib_1 = _delimiterLength;
    this.hb_1 = _delimiterStartIndex;
    return true;
  };
  protoOf(LinesIterator).i = function () {
    if (!this.h()) {
      throw NoSuchElementException_init_$Create$();
    }
    this.fb_1 = 0;
    var lastIndex = this.hb_1;
    var firstIndex = this.gb_1;
    this.gb_1 = this.hb_1 + this.ib_1 | 0;
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.eb_1;
    return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
  };
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_1(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_2(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.lb_1 < 0) {
      $this.jb_1 = 0;
      $this.mb_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.ob_1.rb_1 > 0) {
        $this.nb_1 = $this.nb_1 + 1 | 0;
        tmp_0 = $this.nb_1 >= $this.ob_1.rb_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.lb_1 > charSequenceLength($this.ob_1.pb_1);
      }
      if (tmp) {
        $this.mb_1 = numberRangeToNumber($this.kb_1, get_lastIndex_2($this.ob_1.pb_1));
        $this.lb_1 = -1;
      } else {
        var match = $this.ob_1.sb_1($this.ob_1.pb_1, $this.lb_1);
        if (match == null) {
          $this.mb_1 = numberRangeToNumber($this.kb_1, get_lastIndex_2($this.ob_1.pb_1));
          $this.lb_1 = -1;
        } else {
          var index = match.vb();
          var length = match.wb();
          $this.mb_1 = until($this.kb_1, index);
          $this.kb_1 = index + length | 0;
          $this.lb_1 = $this.kb_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.jb_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.ob_1 = this$0;
    this.jb_1 = -1;
    this.kb_1 = coerceIn_0(this$0.qb_1, 0, charSequenceLength(this$0.pb_1));
    this.lb_1 = this.kb_1;
    this.mb_1 = null;
    this.nb_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).i = function () {
    if (this.jb_1 === -1) {
      calcNext(this);
    }
    if (this.jb_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.mb_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.mb_1 = null;
    this.jb_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.jb_1 === -1) {
      calcNext(this);
    }
    return this.jb_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.pb_1 = input;
    this.qb_1 = startIndex;
    this.rb_1 = limit;
    this.sb_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).g = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
    if (!ignoreCase && strings.j() === 1) {
      var string = single_0(strings);
      var index = !last ? indexOf_1(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
      return index < 0 ? null : to(index, string);
    }
    var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost_0(startIndex, get_lastIndex_2(_this__u8e3s4)), 0);
    if (typeof _this__u8e3s4 === 'string') {
      var inductionVariable = indices.ta_1;
      var last_0 = indices.ua_1;
      var step = indices.va_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          var tmp$ret$0;
          $l$block: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s = strings.g();
            while (_iterator__ex2g4s.h()) {
              var element = _iterator__ex2g4s.i();
              if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
                tmp$ret$0 = element;
                break $l$block;
              }
            }
            tmp$ret$0 = null;
          }
          var matchingString = tmp$ret$0;
          if (!(matchingString == null))
            return to(index_0, matchingString);
        }
         while (!(index_0 === last_0));
    } else {
      var inductionVariable_0 = indices.ta_1;
      var last_1 = indices.ua_1;
      var step_0 = indices.va_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          var tmp$ret$2;
          $l$block_0: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s_0 = strings.g();
            while (_iterator__ex2g4s_0.h()) {
              var element_0 = _iterator__ex2g4s_0.i();
              if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
                tmp$ret$2 = element_0;
                break $l$block_0;
              }
            }
            tmp$ret$2 = null;
          }
          var matchingString_0 = tmp$ret$2;
          if (!(matchingString_0 == null))
            return to(index_1, matchingString_0);
        }
         while (!(index_1 === last_1));
    }
    return null;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast_0(startIndex, 0);
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function indexOf_2(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast_0(startIndex, 0), coerceAtMost_0(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost_0(startIndex, get_lastIndex_2(_this__u8e3s4)), coerceAtLeast_0(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.ta_1;
      var last_0 = indices.ua_1;
      var step = indices.va_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.ta_1;
      var last_1 = indices.ua_1;
      var step_0 = indices.va_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_2(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_2(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
    } else {
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
    }
    return tmp;
  }
  function lineSequence$$inlined$Sequence$1($this_lineSequence) {
    this.xb_1 = $this_lineSequence;
  }
  protoOf(lineSequence$$inlined$Sequence$1).g = function () {
    return new LinesIterator(this.xb_1);
  };
  function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = to(tmp0_safe_receiver.tb_1, tmp0_safe_receiver.ub_1.length);
      }
      return tmp;
    };
  }
  function UnsafeLazyImpl(initializer) {
    this.yb_1 = initializer;
    this.zb_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).m1 = function () {
    if (this.zb_1 === UNINITIALIZED_VALUE_instance) {
      this.zb_1 = ensureNotNull(this.yb_1)();
      this.yb_1 = null;
    }
    return this.zb_1;
  };
  protoOf(UnsafeLazyImpl).ac = function () {
    return !(this.zb_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.ac() ? toString_0(this.m1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function _Result___init__impl__xyqfz8(value) {
    return value;
  }
  function _Result___get_value__impl__bjfvqg($this) {
    return $this;
  }
  function _Result___get_isFailure__impl__jpiriv($this) {
    var tmp = _Result___get_value__impl__bjfvqg($this);
    return tmp instanceof Failure;
  }
  function Result__exceptionOrNull_impl_p6xea9($this) {
    var tmp;
    if (_Result___get_value__impl__bjfvqg($this) instanceof Failure) {
      tmp = _Result___get_value__impl__bjfvqg($this).bc_1;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function Companion_11() {
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function Failure(exception) {
    this.bc_1 = exception;
  }
  protoOf(Failure).equals = function (other) {
    var tmp;
    if (other instanceof Failure) {
      tmp = equals(this.bc_1, other.bc_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Failure).hashCode = function () {
    return hashCode_0(this.bc_1);
  };
  protoOf(Failure).toString = function () {
    return 'Failure(' + this.bc_1.toString() + ')';
  };
  function throwOnFailure(_this__u8e3s4) {
    var tmp = _Result___get_value__impl__bjfvqg(_this__u8e3s4);
    if (tmp instanceof Failure)
      throw _Result___get_value__impl__bjfvqg(_this__u8e3s4).bc_1;
  }
  function createFailure(exception) {
    return new Failure(exception);
  }
  function NotImplementedError(message) {
    message = message === VOID ? 'An operation is not implemented.' : message;
    Error_init_$Init$_0(message, this);
    captureStack(this, NotImplementedError);
  }
  function Pair(first, second) {
    this.tb_1 = first;
    this.ub_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.tb_1) + ', ' + toString_0(this.ub_1) + ')';
  };
  protoOf(Pair).vb = function () {
    return this.tb_1;
  };
  protoOf(Pair).wb = function () {
    return this.ub_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.tb_1 == null ? 0 : hashCode_0(this.tb_1);
    result = imul(result, 31) + (this.ub_1 == null ? 0 : hashCode_0(this.ub_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.tb_1, other.tb_1))
      return false;
    if (!equals(this.ub_1, other.ub_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function Triple(first, second, third) {
    this.cc_1 = first;
    this.dc_1 = second;
    this.ec_1 = third;
  }
  protoOf(Triple).toString = function () {
    return '(' + toString_0(this.cc_1) + ', ' + toString_0(this.dc_1) + ', ' + toString_0(this.ec_1) + ')';
  };
  protoOf(Triple).hashCode = function () {
    var result = this.cc_1 == null ? 0 : hashCode_0(this.cc_1);
    result = imul(result, 31) + (this.dc_1 == null ? 0 : hashCode_0(this.dc_1)) | 0;
    result = imul(result, 31) + (this.ec_1 == null ? 0 : hashCode_0(this.ec_1)) | 0;
    return result;
  };
  protoOf(Triple).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Triple))
      return false;
    if (!equals(this.cc_1, other.cc_1))
      return false;
    if (!equals(this.dc_1, other.dc_1))
      return false;
    if (!equals(this.ec_1, other.ec_1))
      return false;
    return true;
  };
  function _UInt___init__impl__l7qpdl(data) {
    return data;
  }
  function _UInt___get_data__impl__f0vqqw($this) {
    return $this;
  }
  function Companion_12() {
    Companion_instance_12 = this;
    this.fc_1 = _UInt___init__impl__l7qpdl(0);
    this.gc_1 = _UInt___init__impl__l7qpdl(-1);
    this.hc_1 = 4;
    this.ic_1 = 32;
  }
  var Companion_instance_12;
  function Companion_getInstance_12() {
    if (Companion_instance_12 == null)
      new Companion_12();
    return Companion_instance_12;
  }
  function UInt__compareTo_impl_yacclj($this, other) {
    return uintCompare(_UInt___get_data__impl__f0vqqw($this), _UInt___get_data__impl__f0vqqw(other));
  }
  function UInt__compareTo_impl_yacclj_0($this, other) {
    return UInt__compareTo_impl_yacclj($this.jc_1, other instanceof UInt ? other.jc_1 : THROW_CCE());
  }
  function UInt__toString_impl_dbgl21($this) {
    // Inline function 'kotlin.uintToString' call
    // Inline function 'kotlin.uintToLong' call
    var value = _UInt___get_data__impl__f0vqqw($this);
    return bitwiseAnd(fromInt(value), new Long(-1, 0)).toString();
  }
  function UInt__hashCode_impl_z2mhuw($this) {
    return $this;
  }
  function UInt__equals_impl_ffdoxg($this, other) {
    if (!(other instanceof UInt))
      return false;
    if (!($this === other.jc_1))
      return false;
    return true;
  }
  function UInt(data) {
    Companion_getInstance_12();
    this.jc_1 = data;
  }
  protoOf(UInt).kc = function (other) {
    return UInt__compareTo_impl_yacclj(this.jc_1, other);
  };
  protoOf(UInt).d = function (other) {
    return UInt__compareTo_impl_yacclj_0(this, other);
  };
  protoOf(UInt).toString = function () {
    return UInt__toString_impl_dbgl21(this.jc_1);
  };
  protoOf(UInt).hashCode = function () {
    return UInt__hashCode_impl_z2mhuw(this.jc_1);
  };
  protoOf(UInt).equals = function (other) {
    return UInt__equals_impl_ffdoxg(this.jc_1, other);
  };
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function toString_6(_this__u8e3s4, radix) {
    // Inline function 'kotlin.UInt.toInt' call
    var tmp0 = _UInt___get_data__impl__f0vqqw(_this__u8e3s4);
    // Inline function 'kotlin.uintToString' call
    var base = checkRadix(radix);
    // Inline function 'kotlin.uintToLong' call
    var tmp$ret$2 = bitwiseAnd(fromInt(tmp0), new Long(-1, 0));
    return ulongToString(tmp$ret$2, base);
  }
  function toUIntOrNull(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var limit = _UInt___init__impl__l7qpdl(-1);
    var start;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1 || !(firstChar === _Char___init__impl__6a9atx(43)))
        return null;
      start = 1;
    } else {
      start = 0;
    }
    var limitForMaxRadix = _UInt___init__impl__l7qpdl(119304647);
    var limitBeforeMul = limitForMaxRadix;
    // Inline function 'kotlin.toUInt' call
    var uradix = _UInt___init__impl__l7qpdl(radix);
    var result = _UInt___init__impl__l7qpdl(0);
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        var tmp0 = result;
        // Inline function 'kotlin.UInt.compareTo' call
        var other = limitBeforeMul;
        if (uintCompare(_UInt___get_data__impl__f0vqqw(tmp0), _UInt___get_data__impl__f0vqqw(other)) > 0) {
          if (limitBeforeMul === limitForMaxRadix) {
            // Inline function 'kotlin.UInt.div' call
            limitBeforeMul = uintDivide(limit, uradix);
            var tmp0_0 = result;
            // Inline function 'kotlin.UInt.compareTo' call
            var other_0 = limitBeforeMul;
            if (uintCompare(_UInt___get_data__impl__f0vqqw(tmp0_0), _UInt___get_data__impl__f0vqqw(other_0)) > 0) {
              return null;
            }
          } else {
            return null;
          }
        }
        // Inline function 'kotlin.UInt.times' call
        var this_0 = result;
        result = _UInt___init__impl__l7qpdl(imul(_UInt___get_data__impl__f0vqqw(this_0), _UInt___get_data__impl__f0vqqw(uradix)));
        var beforeAdding = result;
        var tmp0_1 = result;
        // Inline function 'kotlin.toUInt' call
        // Inline function 'kotlin.UInt.plus' call
        var other_1 = _UInt___init__impl__l7qpdl(digit);
        result = _UInt___init__impl__l7qpdl(_UInt___get_data__impl__f0vqqw(tmp0_1) + _UInt___get_data__impl__f0vqqw(other_1) | 0);
        // Inline function 'kotlin.UInt.compareTo' call
        var this_1 = result;
        if (uintCompare(_UInt___get_data__impl__f0vqqw(this_1), _UInt___get_data__impl__f0vqqw(beforeAdding)) < 0)
          return null;
      }
       while (inductionVariable < length);
    return result;
  }
  function Vec(x, y) {
    this.lc_1 = x;
    this.mc_1 = y;
  }
  protoOf(Vec).nc = function (o) {
    return new Vec(this.lc_1 + o.lc_1, this.mc_1 + o.mc_1);
  };
  protoOf(Vec).oc = function (k) {
    return new Vec(this.lc_1 * k, this.mc_1 * k);
  };
  protoOf(Vec).pc = function (o) {
    var dx = this.lc_1 - o.lc_1;
    var dy = this.mc_1 - o.mc_1;
    // Inline function 'kotlin.math.sqrt' call
    var x = dx * dx + dy * dy;
    return Math.sqrt(x);
  };
  protoOf(Vec).toString = function () {
    return 'Vec(x=' + this.lc_1 + ', y=' + this.mc_1 + ')';
  };
  protoOf(Vec).hashCode = function () {
    var result = getNumberHashCode(this.lc_1);
    result = imul(result, 31) + getNumberHashCode(this.mc_1) | 0;
    return result;
  };
  protoOf(Vec).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Vec))
      return false;
    if (!equals(this.lc_1, other.lc_1))
      return false;
    if (!equals(this.mc_1, other.mc_1))
      return false;
    return true;
  };
  function Cell(col, row) {
    this.qc_1 = col;
    this.rc_1 = row;
  }
  protoOf(Cell).sc = function () {
    return new Vec(this.qc_1 + 0.5, this.rc_1 + 0.5);
  };
  protoOf(Cell).toString = function () {
    return 'Cell(col=' + this.qc_1 + ', row=' + this.rc_1 + ')';
  };
  protoOf(Cell).hashCode = function () {
    var result = this.qc_1;
    result = imul(result, 31) + this.rc_1 | 0;
    return result;
  };
  protoOf(Cell).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Cell))
      return false;
    if (!(this.qc_1 === other.qc_1))
      return false;
    if (!(this.rc_1 === other.rc_1))
      return false;
    return true;
  };
  function Block(col, row, cols, rows, height) {
    this.tc_1 = col;
    this.uc_1 = row;
    this.vc_1 = cols;
    this.wc_1 = rows;
    this.xc_1 = height;
  }
  protoOf(Block).vb = function () {
    return this.tc_1;
  };
  protoOf(Block).wb = function () {
    return this.uc_1;
  };
  protoOf(Block).yc = function () {
    return this.vc_1;
  };
  protoOf(Block).zc = function () {
    return this.wc_1;
  };
  protoOf(Block).ad = function () {
    return this.xc_1;
  };
  protoOf(Block).toString = function () {
    return 'Block(col=' + this.tc_1 + ', row=' + this.uc_1 + ', cols=' + this.vc_1 + ', rows=' + this.wc_1 + ', height=' + this.xc_1 + ')';
  };
  protoOf(Block).hashCode = function () {
    var result = this.tc_1;
    result = imul(result, 31) + this.uc_1 | 0;
    result = imul(result, 31) + this.vc_1 | 0;
    result = imul(result, 31) + this.wc_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.xc_1) | 0;
    return result;
  };
  protoOf(Block).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Block))
      return false;
    if (!(this.tc_1 === other.tc_1))
      return false;
    if (!(this.uc_1 === other.uc_1))
      return false;
    if (!(this.vc_1 === other.vc_1))
      return false;
    if (!(this.wc_1 === other.wc_1))
      return false;
    if (!equals(this.xc_1, other.xc_1))
      return false;
    return true;
  };
  function mergeBlocks($this) {
    // Inline function 'kotlin.collections.mutableSetOf' call
    var taken = LinkedHashSet_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    var out = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = $this.dd_1;
    if (inductionVariable < last)
      do {
        var r = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        var last_0 = $this.dd_1;
        if (inductionVariable_0 < last_0)
          $l$loop: do {
            var c = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!mergeBlocks$free($this, taken, c, r))
              continue $l$loop;
            var w = 1;
            while ((c + w | 0) < $this.dd_1 && mergeBlocks$free($this, taken, c + w | 0, r)) {
              w = w + 1 | 0;
            }
            var h = 1;
            $l$loop_0: while (true) {
              var tmp;
              if ((r + h | 0) < $this.dd_1) {
                var tmp0 = until(c, c + w | 0);
                var tmp$ret$2;
                $l$block_0: {
                  // Inline function 'kotlin.collections.all' call
                  var tmp_0;
                  if (isInterface(tmp0, Collection)) {
                    tmp_0 = tmp0.o();
                  } else {
                    tmp_0 = false;
                  }
                  if (tmp_0) {
                    tmp$ret$2 = true;
                    break $l$block_0;
                  }
                  var inductionVariable_1 = tmp0.ta_1;
                  var last_1 = tmp0.ua_1;
                  if (inductionVariable_1 <= last_1)
                    do {
                      var element = inductionVariable_1;
                      inductionVariable_1 = inductionVariable_1 + 1 | 0;
                      var it = element;
                      if (!mergeBlocks$free($this, taken, it, r + h | 0)) {
                        tmp$ret$2 = false;
                        break $l$block_0;
                      }
                    }
                     while (!(element === last_1));
                  tmp$ret$2 = true;
                }
                tmp = tmp$ret$2;
              } else {
                tmp = false;
              }
              if (!tmp) {
                break $l$loop_0;
              }
              h = h + 1 | 0;
            }
            var inductionVariable_2 = r;
            var last_2 = r + h | 0;
            if (inductionVariable_2 < last_2)
              do {
                var y = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var inductionVariable_3 = c;
                var last_3 = c + w | 0;
                if (inductionVariable_3 < last_3)
                  do {
                    var x = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    // Inline function 'kotlin.collections.plusAssign' call
                    var element_0 = new Cell(x, y);
                    taken.e(element_0);
                  }
                   while (inductionVariable_3 < last_3);
              }
               while (inductionVariable_2 < last_2);
            // Inline function 'kotlin.collections.plusAssign' call
            var element_1 = new Block(c, r, w, h, Companion_getInstance_13().hd_1.n(imul(out.j(), 5) % Companion_getInstance_13().hd_1.j() | 0));
            out.e(element_1);
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
    return out;
  }
  function Companion_13() {
    Companion_instance_13 = this;
    this.gd_1 = listOf_0([new Cell(1, 0), new Cell(-1, 0), new Cell(0, 1), new Cell(0, -1)]);
    this.hd_1 = listOf_0([0.9, 1.5, 1.1, 1.8, 1.3, 1.0, 1.6]);
    this.id_1 = new Arena('Depot', '\n            .............\n            .####.######.\n            .####.######.\n            .####........\n            ....##.##.##.\n            .##.##.##.##.\n            .##.##.##.##.\n            .##.##....##.\n            .......##....\n            .####.###.##.\n            .####.###.##.\n            .####.###.##.\n            .............\n            ');
    this.jd_1 = new Arena('Terrace', '\n            .............\n            .##.#####.##.\n            .##.#####.##.\n            .##.......##.\n            .##.##.##.##.\n            ....##.##....\n            .##.......##.\n            .##.##.##.##.\n            .##.##.##.##.\n            .............\n            .#####.#####.\n            .#####.#####.\n            .............\n            ');
    this.kd_1 = new Arena('Cistern', '\n            .............\n            .###.###.###.\n            .###.###.###.\n            .###.....###.\n            .....###.....\n            .###.###.###.\n            .###.###.###.\n            .###.###.###.\n            .....###.....\n            .###.....###.\n            .###.###.###.\n            .###.###.###.\n            .............\n            ');
    this.ld_1 = listOf_0([this.id_1, this.jd_1, this.kd_1]);
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    if (Companion_instance_13 == null)
      new Companion_13();
    return Companion_instance_13;
  }
  function mergeBlocks$free(this$0, taken, col, row) {
    return !(charCodeAt(this$0.cd_1.n(row), col) === _Char___init__impl__6a9atx(46)) && !taken.i1(new Cell(col, row));
  }
  function Arena(name, plan) {
    Companion_getInstance_13();
    this.bd_1 = name;
    this.cd_1 = lines(trimIndent(plan));
    this.dd_1 = this.cd_1.j();
    var tmp = this;
    // Inline function 'kotlin.collections.flatMapIndexed' call
    var tmp0 = this.cd_1;
    // Inline function 'kotlin.collections.flatMapIndexedTo' call
    var destination = ArrayList_init_$Create$();
    var index = 0;
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var r = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.text.mapIndexedNotNull' call
      // Inline function 'kotlin.text.mapIndexedNotNullTo' call
      var destination_0 = ArrayList_init_$Create$();
      // Inline function 'kotlin.text.forEachIndexed' call
      var index_0 = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(element)) {
        var item = charSequenceGet(element, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz_0 = index_0;
        index_0 = _unary__edvuaz_0 + 1 | 0;
        var tmp0_safe_receiver = item === _Char___init__impl__6a9atx(46) ? new Cell(_unary__edvuaz_0, r) : null;
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination_0.e(tmp0_safe_receiver);
        }
      }
      var list = destination_0;
      addAll(destination, list);
    }
    tmp.ed_1 = destination;
    this.fd_1 = mergeBlocks(this);
    var tmp0_0 = this.cd_1;
    var tmp$ret$10;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(tmp0_0, Collection)) {
        tmp_0 = tmp0_0.o();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$10 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0_0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (!(element_0.length === this.dd_1)) {
          tmp$ret$10 = false;
          break $l$block_0;
        }
      }
      tmp$ret$10 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$10) {
      var message = this.bd_1 + ' must be square';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  protoOf(Arena).md = function (col, row) {
    return (0 <= row ? row < this.dd_1 : false) && (0 <= col ? col < this.dd_1 : false) && charCodeAt(this.cd_1.n(row), col) === _Char___init__impl__6a9atx(46);
  };
  protoOf(Arena).nd = function (cell) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = Companion_getInstance_13().gd_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = new Cell(cell.qc_1 + item.qc_1 | 0, cell.rc_1 + item.rc_1 | 0);
      destination.e(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.g();
    while (_iterator__ex2g4s_0.h()) {
      var element = _iterator__ex2g4s_0.i();
      if (this.md(element.qc_1, element.rc_1)) {
        destination_0.e(element);
      }
    }
    return destination_0;
  };
  protoOf(Arena).od = function (cell) {
    return this.nd(cell).j() > 2;
  };
  function Companion_14() {
  }
  protoOf(Companion_14).pd = function (line) {
    var f = split(line, [',']);
    if (!(f.j() === 5))
      return null;
    var tmp = Names_getInstance().sd(f.n(0));
    var tmp0_elvis_lhs = toIntOrNull(f.n(1));
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var tmp_1 = tmp_0;
    var tmp1_elvis_lhs = toDoubleOrNull(f.n(2));
    var tmp_2;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_2 = tmp1_elvis_lhs;
    }
    var tmp_3 = tmp_2;
    var tmp2_elvis_lhs = toIntOrNull(f.n(3));
    var tmp_4;
    if (tmp2_elvis_lhs == null) {
      return null;
    } else {
      tmp_4 = tmp2_elvis_lhs;
    }
    return new Entry_0(tmp, tmp_1, tmp_3, tmp_4, f.n(4) === '1');
  };
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Entry_0(name, score, at, seed, won) {
    this.td_1 = name;
    this.ud_1 = score;
    this.vd_1 = at;
    this.wd_1 = seed;
    this.xd_1 = won;
  }
  protoOf(Entry_0).yd = function () {
    return joinToString_0(listOf_0([this.td_1, this.ud_1, numberToLong(this.vd_1), this.wd_1, this.xd_1 ? 1 : 0]), ',');
  };
  protoOf(Entry_0).vb = function () {
    return this.td_1;
  };
  protoOf(Entry_0).wb = function () {
    return this.ud_1;
  };
  protoOf(Entry_0).zd = function (name, score, at, seed, won) {
    return new Entry_0(name, score, at, seed, won);
  };
  protoOf(Entry_0).ae = function (name, score, at, seed, won, $super) {
    name = name === VOID ? this.td_1 : name;
    score = score === VOID ? this.ud_1 : score;
    at = at === VOID ? this.vd_1 : at;
    seed = seed === VOID ? this.wd_1 : seed;
    won = won === VOID ? this.xd_1 : won;
    return $super === VOID ? this.zd(name, score, at, seed, won) : $super.zd.call(this, name, score, at, seed, won);
  };
  protoOf(Entry_0).toString = function () {
    return 'Entry(name=' + this.td_1 + ', score=' + this.ud_1 + ', at=' + this.vd_1 + ', seed=' + this.wd_1 + ', won=' + this.xd_1 + ')';
  };
  protoOf(Entry_0).hashCode = function () {
    var result = getStringHashCode(this.td_1);
    result = imul(result, 31) + this.ud_1 | 0;
    result = imul(result, 31) + getNumberHashCode(this.vd_1) | 0;
    result = imul(result, 31) + this.wd_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.xd_1) | 0;
    return result;
  };
  protoOf(Entry_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Entry_0))
      return false;
    if (!(this.td_1 === other.td_1))
      return false;
    if (!(this.ud_1 === other.ud_1))
      return false;
    if (!equals(this.vd_1, other.vd_1))
      return false;
    if (!(this.wd_1 === other.wd_1))
      return false;
    if (!(this.xd_1 === other.xd_1))
      return false;
    return true;
  };
  function Names() {
    Names_instance = this;
    this.qd_1 = 3;
    this.rd_1 = setOf_0(['ASS', 'CUM', 'FAG', 'FCK', 'FUC', 'FUK', 'FUX', 'JEW', 'KKK', 'NIG', 'NGR', 'SEX', 'TIT', 'WTF', 'CNT', 'DIK', 'DIC', 'COK', 'SHT', 'SUK', 'VAG', 'PNS', 'KYS', 'GAY', 'GEY', 'PIS', 'POO', 'RAP']);
  }
  protoOf(Names).sd = function (raw) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.text.filter' call
    var tmp0 = raw.toUpperCase();
    // Inline function 'kotlin.text.filterTo' call
    var destination = StringBuilder_init_$Create$_1();
    var inductionVariable = 0;
    var last = charSequenceLength(tmp0);
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = charSequenceGet(tmp0, index);
        if (_Char___init__impl__6a9atx(65) <= element ? element <= _Char___init__impl__6a9atx(90) : false) {
          destination.t5(element);
        }
      }
       while (inductionVariable < last);
    var tmp$ret$2 = destination.toString();
    return padEnd(take_0(tmp$ret$2, 3), 3, _Char___init__impl__6a9atx(65));
  };
  protoOf(Names).be = function (name) {
    return !this.rd_1.i1(name);
  };
  var Names_instance;
  function Names_getInstance() {
    if (Names_instance == null)
      new Names();
    return Names_instance;
  }
  function Companion_15() {
    this.ce_1 = 5400000.0;
  }
  protoOf(Companion_15).pd = function (text) {
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = lines(text);
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_safe_receiver = Companion_instance_14.pd(element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.e(tmp0_safe_receiver);
      }
    }
    return new Board(destination);
  };
  var Companion_instance_15;
  function Companion_getInstance_15() {
    return Companion_instance_15;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.de_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).r7 = function (a, b) {
    return this.de_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).a2 = function () {
    return this.de_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function Board$top$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.ud_1;
    var tmp$ret$2 = a.ud_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function Board$top$lambda_0($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        var tmp_0 = a.vd_1;
        var tmp$ret$2 = b.vd_1;
        tmp = compareValues(tmp_0, tmp$ret$2);
      }
      return tmp;
    };
  }
  function Board$encode$lambda(it) {
    return it.yd();
  }
  function Board(saved) {
    saved = saved === VOID ? emptyList() : saved;
    this.ee_1 = toMutableList(saved);
  }
  protoOf(Board).fe = function (entry) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.ee_1.e(entry);
  };
  protoOf(Board).ge = function (count, since) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.ee_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.vd_1 >= since) {
        destination.e(element);
      }
    }
    var tmp = destination;
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = Board$top$lambda;
    // Inline function 'kotlin.comparisons.thenBy' call
    var this_0 = new sam$kotlin_Comparator$0_0(tmp_0);
    var tmp_1 = Board$top$lambda_0(this_0);
    var tmp$ret$4 = new sam$kotlin_Comparator$0_0(tmp_1);
    return take(sortedWith(tmp, tmp$ret$4), count);
  };
  protoOf(Board).he = function (score, since) {
    var tmp0 = this.ee_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.vd_1 >= since && element.ud_1 > score) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$0 = count;
    }
    return tmp$ret$0 + 1 | 0;
  };
  protoOf(Board).ie = function (score, since) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.ee_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (element.vd_1 >= since) {
        destination.e(element);
      }
    }
    var day = destination;
    var tmp;
    if (day.j() < 10) {
      tmp = null;
    } else {
      var tmp$ret$3;
      $l$block: {
        // Inline function 'kotlin.collections.count' call
        var tmp_0;
        if (isInterface(day, Collection)) {
          tmp_0 = day.o();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$3 = 0;
          break $l$block;
        }
        var count = 0;
        var _iterator__ex2g4s_0 = day.g();
        while (_iterator__ex2g4s_0.h()) {
          var element_0 = _iterator__ex2g4s_0.i();
          if (element_0.ud_1 < score) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
        tmp$ret$3 = count;
      }
      tmp = imul(tmp$ret$3, 100) / day.j() | 0;
    }
    return tmp;
  };
  protoOf(Board).je = function (now) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.ee_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      if (now - element.vd_1 < 5400000.0) {
        destination.e(element);
      }
    }
    var recent = destination;
    if (recent.j() < 8)
      return null;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = recent.g();
    if (!iterator.h())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator.i().vd_1;
    while (iterator.h()) {
      var v = iterator.i().vd_1;
      // Inline function 'kotlin.comparisons.minOf' call
      var a = minValue;
      minValue = Math.min(a, v);
    }
    var tmp$ret$3 = minValue;
    var span = coerceAtLeast(now - tmp$ret$3, 5 * 60000.0);
    return recent.j() * 3600000.0 / span;
  };
  protoOf(Board).yd = function () {
    return joinToString_0(this.ee_1, '\n', VOID, VOID, VOID, VOID, Board$encode$lambda);
  };
  protoOf(Board).ke = function () {
    return 'initials,score,unix_ms,seed,won_prize\n' + this.yd() + '\n';
  };
  function Companion_16() {
  }
  protoOf(Companion_16).pd = function (fragment) {
    var f = split(removePrefix(removePrefix(fragment, '#'), 'c='), ['.']);
    if (!(f.j() === 3))
      return null;
    var tmp0_safe_receiver = toUIntOrNull(f.n(0), 36);
    var tmp;
    var tmp_0 = tmp0_safe_receiver;
    if ((tmp_0 == null ? null : new UInt(tmp_0)) == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.UInt.toInt' call
      tmp = _UInt___get_data__impl__f0vqqw(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    var seed = tmp_1;
    var tmp2_safe_receiver = toIntOrNull_0(f.n(1), 36);
    var tmp_2;
    if (tmp2_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_3;
      if (0 <= tmp2_safe_receiver ? tmp2_safe_receiver <= Score_getInstance().pe_1 : false) {
        tmp_3 = tmp2_safe_receiver;
      } else {
        tmp_3 = null;
      }
      tmp_2 = tmp_3;
    }
    var tmp3_elvis_lhs = tmp_2;
    var tmp_4;
    if (tmp3_elvis_lhs == null) {
      return null;
    } else {
      tmp_4 = tmp3_elvis_lhs;
    }
    var score = tmp_4;
    // Inline function 'kotlin.takeIf' call
    var this_0 = Names_getInstance().sd(f.n(2));
    var tmp_5;
    if (Names_getInstance().be(this_0)) {
      tmp_5 = this_0;
    } else {
      tmp_5 = null;
    }
    var tmp4_elvis_lhs = tmp_5;
    return new Challenge(seed, score, tmp4_elvis_lhs == null ? 'AAA' : tmp4_elvis_lhs);
  };
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function Challenge(seed, score, name) {
    this.qe_1 = seed;
    this.re_1 = score;
    this.se_1 = name;
  }
  protoOf(Challenge).yd = function () {
    // Inline function 'kotlin.toUInt' call
    var this_0 = this.qe_1;
    var tmp$ret$0 = _UInt___init__impl__l7qpdl(this_0);
    return 'c=' + toString_6(tmp$ret$0, 36) + '.' + toString_3(this.re_1, 36) + '.' + this.se_1;
  };
  protoOf(Challenge).toString = function () {
    return 'Challenge(seed=' + this.qe_1 + ', score=' + this.re_1 + ', name=' + this.se_1 + ')';
  };
  protoOf(Challenge).hashCode = function () {
    var result = this.qe_1;
    result = imul(result, 31) + this.re_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.se_1) | 0;
    return result;
  };
  protoOf(Challenge).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Challenge))
      return false;
    if (!(this.qe_1 === other.qe_1))
      return false;
    if (!(this.re_1 === other.re_1))
      return false;
    if (!(this.se_1 === other.se_1))
      return false;
    return true;
  };
  var Skill_FIRST_TIMER_instance;
  var Skill_REGULAR_instance;
  var Skill_SHOTCALLER_instance;
  var Skill_entriesInitialized;
  function Skill_initEntries() {
    if (Skill_entriesInitialized)
      return Unit_instance;
    Skill_entriesInitialized = true;
    Skill_FIRST_TIMER_instance = new Skill('FIRST_TIMER', 0, 1.7, 0.5, 0.35, 0.35, 0.08);
    Skill_REGULAR_instance = new Skill('REGULAR', 1, 0.95, 0.25, 0.75, 0.35, 0.02);
    Skill_SHOTCALLER_instance = new Skill('SHOTCALLER', 2, 0.45, 0.08, 0.97, 0.4, 0.0);
  }
  function Skill(name, ordinal, drift, lost, hearing, nerve, asleep) {
    Enum.call(this, name, ordinal);
    this.ve_1 = drift;
    this.we_1 = lost;
    this.xe_1 = hearing;
    this.ye_1 = nerve;
    this.ze_1 = asleep;
  }
  function call($this, read, runner, skill, rng) {
    if (rng.bf() < skill.ze_1)
      return null;
    var route = read.ef_1.n(runner);
    var kind = read.cf_1;
    var tmp0_safe_receiver = lastOrNull(read.ff_1.n(runner));
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (rng.bf() < skill.xe_1) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var heard = tmp;
    var tmp2_elvis_lhs = heard == null ? null : heard.gf_1;
    var from = tmp2_elvis_lhs == null ? kind.of_1 : tmp2_elvis_lhs;
    var blind = kind.tf() - from;
    var truth = route.wf(kind.tf());
    var tmp_1;
    if (route.xf(from, kind.tf()) > 0 && rng.bf() < skill.we_1) {
      tmp_1 = true;
    } else {
      var tmp_2;
      var tmp_3;
      if (heard == null) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp_3 = !kind.rf_1.o();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp_2 = rng.bf() < skill.we_1;
      } else {
        tmp_2 = false;
      }
      tmp_1 = tmp_2;
    }
    var wrongLane = tmp_1;
    var spread = skill.ve_1 * (0.45 + 0.3 * blind);
    var base = wrongLane ? route.wf(from) : truth;
    var spot = new Vec(base.lc_1 + rng.yf() * spread * 0.7, base.mc_1 + rng.yf() * spread * 0.7);
    var latest = heard == null ? 1.0 : 1 - last(kind.rf_1);
    return new Call(spot, latest * (skill.ye_1 + (1 - skill.ye_1) * rng.bf()));
  }
  function Bots() {
  }
  protoOf(Bots).zf = function (seed, skill, rng) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = ReadFactory_instance.eg(seed).g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      // Inline function 'kotlin.collections.mapNotNull' call
      var tmp0 = get_indices_0(element.ef_1);
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var inductionVariable = tmp0.ta_1;
      var last = tmp0.ua_1;
      if (inductionVariable <= last)
        do {
          var element_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element_0;
          var tmp0_safe_receiver = call(Bots_instance, element, it, skill, rng);
          if (tmp0_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            destination.e(tmp0_safe_receiver);
          }
        }
         while (!(element_0 === last));
      var calls = destination;
      sum = tmp + Score_getInstance().fg(element, calls).ig() | 0;
    }
    return sum;
  };
  var Bots_instance;
  function Bots_getInstance() {
    return Bots_instance;
  }
  function Skill_FIRST_TIMER_getInstance() {
    Skill_initEntries();
    return Skill_FIRST_TIMER_instance;
  }
  function Skill_REGULAR_getInstance() {
    Skill_initEntries();
    return Skill_REGULAR_instance;
  }
  function Skill_SHOTCALLER_getInstance() {
    Skill_initEntries();
    return Skill_SHOTCALLER_instance;
  }
  var Phase_READY_instance;
  var Phase_WATCH_instance;
  var Phase_DARK_instance;
  var Phase_REVEAL_instance;
  var Phase_DONE_instance;
  var Phase_entriesInitialized;
  function Phase_initEntries() {
    if (Phase_entriesInitialized)
      return Unit_instance;
    Phase_entriesInitialized = true;
    Phase_READY_instance = new Phase('READY', 0);
    Phase_WATCH_instance = new Phase('WATCH', 1);
    Phase_DARK_instance = new Phase('DARK', 2);
    Phase_REVEAL_instance = new Phase('REVEAL', 3);
    Phase_DONE_instance = new Phase('DONE', 4);
  }
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Seat() {
    var tmp = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp.jg_1 = ArrayList_init_$Create$();
    var tmp_0 = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp_0.kg_1 = ArrayList_init_$Create$();
  }
  protoOf(Seat).tf = function () {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = this.kg_1.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.ig() | 0;
    }
    return sum;
  };
  function step($this) {
    var tmp = $this;
    var tmp_0;
    switch ($this.pg_1.r1_1) {
      case 0:
        tmp_0 = Phase_WATCH_getInstance();
        break;
      case 1:
        tmp_0 = Phase_DARK_getInstance();
        break;
      case 2:
        var _iterator__ex2g4s = $this.ng_1.g();
        while (_iterator__ex2g4s.h()) {
          var seat = _iterator__ex2g4s.i();
          var tmp0 = seat.kg_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element = Score_getInstance().fg($this.sg(), seat.jg_1);
          tmp0.e(element);
        }

        tmp_0 = Phase_REVEAL_getInstance();
        break;
      case 3:
        var tmp_1;
        if ($this.og_1 === get_lastIndex_1($this.mg_1)) {
          tmp_1 = Phase_DONE_getInstance();
        } else {
          $this.og_1 = $this.og_1 + 1 | 0;
          var _iterator__ex2g4s_0 = $this.ng_1.g();
          while (_iterator__ex2g4s_0.h()) {
            var seat_0 = _iterator__ex2g4s_0.i();
            seat_0.jg_1.i2();
          }
          tmp_1 = Phase_READY_getInstance();
        }

        tmp_0 = tmp_1;
        break;
      case 4:
        tmp_0 = Phase_DONE_getInstance();
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    tmp.pg_1 = tmp_0;
    $this.rg_1($this.pg_1);
  }
  function Companion_17() {
    Companion_instance_17 = this;
    this.tg_1 = -1;
    this.ug_1 = 2.0;
    this.vg_1 = 1.3;
    this.wg_1 = 2.6;
    this.xg_1 = 0.8;
    var tmp = this;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = get_entries().g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp_0 = sum;
      sum = tmp_0 + (element.tf() + 2.6);
    }
    tmp.yg_1 = sum + 2.0 + 1.3 * (get_entries().j() - 1 | 0);
  }
  var Companion_instance_17;
  function Companion_getInstance_17() {
    if (Companion_instance_17 == null)
      new Companion_17();
    return Companion_instance_17;
  }
  function Match$onPhase$lambda(it) {
    return Unit_instance;
  }
  function Match(seed, seats) {
    Companion_getInstance_17();
    seats = seats === VOID ? 1 : seats;
    this.lg_1 = seed;
    this.mg_1 = ReadFactory_instance.eg(this.lg_1);
    var tmp = this;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(seats);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < seats)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$4 = new Seat();
        list.e(tmp$ret$4);
      }
       while (inductionVariable < seats);
    tmp.ng_1 = list;
    this.og_1 = 0;
    this.pg_1 = Phase_READY_getInstance();
    this.qg_1 = 0.0;
    var tmp_0 = this;
    tmp_0.rg_1 = Match$onPhase$lambda;
  }
  protoOf(Match).sg = function () {
    return this.mg_1.n(this.og_1);
  };
  protoOf(Match).zg = function () {
    var tmp;
    switch (this.pg_1.r1_1) {
      case 0:
        tmp = this.og_1 === 0 ? 2.0 : 1.3;
        break;
      case 1:
        tmp = this.sg().cf_1.of_1;
        break;
      case 2:
        tmp = this.sg().cf_1.pf_1;
        break;
      case 3:
        tmp = 2.6;
        break;
      case 4:
        tmp = Infinity;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(Match).ah = function () {
    var tmp;
    switch (this.pg_1.r1_1) {
      case 0:
        tmp = 0.0;
        break;
      case 1:
        tmp = this.qg_1;
        break;
      case 2:
        tmp = this.sg().cf_1.of_1 + this.qg_1;
        break;
      case 3:
      case 4:
        tmp = this.sg().cf_1.tf();
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(Match).bh = function () {
    return this.pg_1.equals(Phase_DARK_getInstance()) ? 1 - this.qg_1 / this.sg().cf_1.pf_1 : 0.0;
  };
  protoOf(Match).ch = function (seconds) {
    this.qg_1 = this.qg_1 + seconds;
    while (!this.pg_1.equals(Phase_DONE_getInstance()) && this.qg_1 >= this.zg()) {
      this.qg_1 = this.qg_1 - this.zg();
      step(this);
    }
  };
  protoOf(Match).dh = function (seat, spot) {
    if (!this.pg_1.equals(Phase_DARK_getInstance()))
      return -1;
    var calls = this.ng_1.n(seat).jg_1;
    var tmp0 = get_indices_0(calls);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = tmp0.g();
      if (!iterator.h()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$0 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var minValue = calls.n(it).eh_1.pc(spot);
      do {
        var e = iterator.i();
        var v = calls.n(e).eh_1.pc(spot);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.h());
      tmp$ret$0 = minElem;
    }
    var near = tmp$ret$0;
    var tmp;
    if (!(near == null) && calls.n(near).eh_1.pc(spot) < 0.8) {
      tmp = near;
    } else if (calls.j() < this.sg().cf_1.nf_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Call(spot, this.bh());
      calls.e(element);
      tmp = get_lastIndex_1(calls);
    } else {
      var tmp_0;
      if (near == null) {
        return -1;
      } else {
        tmp_0 = near;
      }
      tmp = tmp_0;
    }
    var held = tmp;
    this.gh(seat, held, spot);
    return held;
  };
  protoOf(Match).gh = function (seat, held, spot) {
    var calls = this.ng_1.n(seat).jg_1;
    if (!this.pg_1.equals(Phase_DARK_getInstance()) || !(0 <= held ? held <= (calls.j() - 1 | 0) : false))
      return Unit_instance;
    var limit = this.sg().df_1.dd_1;
    calls.e2(held, new Call(new Vec(coerceIn(spot.lc_1, 0.0, limit), coerceIn(spot.mc_1, 0.0, limit)), this.bh()));
  };
  protoOf(Match).hh = function () {
    var tmp0 = this.ng_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        var tmp_0;
        if (element.kg_1.j() >= 2) {
          var tmp0_0 = element.kg_1;
          var tmp$ret$2;
          $l$block_1: {
            // Inline function 'kotlin.collections.all' call
            var tmp_1;
            if (isInterface(tmp0_0, Collection)) {
              tmp_1 = tmp0_0.o();
            } else {
              tmp_1 = false;
            }
            if (tmp_1) {
              tmp$ret$2 = true;
              break $l$block_1;
            }
            var _iterator__ex2g4s_0 = tmp0_0.g();
            while (_iterator__ex2g4s_0.h()) {
              var element_0 = _iterator__ex2g4s_0.i();
              if (!(element_0.ih() == null)) {
                tmp$ret$2 = false;
                break $l$block_1;
              }
            }
            tmp$ret$2 = true;
          }
          tmp_0 = tmp$ret$2;
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function Phase_READY_getInstance() {
    Phase_initEntries();
    return Phase_READY_instance;
  }
  function Phase_WATCH_getInstance() {
    Phase_initEntries();
    return Phase_WATCH_instance;
  }
  function Phase_DARK_getInstance() {
    Phase_initEntries();
    return Phase_DARK_instance;
  }
  function Phase_REVEAL_getInstance() {
    Phase_initEntries();
    return Phase_REVEAL_instance;
  }
  function Phase_DONE_getInstance() {
    Phase_initEntries();
    return Phase_DONE_instance;
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.jh_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).r7 = function (a, b) {
    return this.jh_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).a2 = function () {
    return this.jh_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function PrizeDial$prior$delegate$lambda() {
    var rng = new Rng(2027);
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(400);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 400)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var skill = (index % 10 | 0) < 5 ? Skill_FIRST_TIMER_getInstance() : (index % 10 | 0) < 9 ? Skill_REGULAR_getInstance() : Skill_SHOTCALLER_getInstance();
        var tmp$ret$4 = Bots_instance.zf(rng.g8(), skill, rng);
        list.e(tmp$ret$4);
      }
       while (inductionVariable < 400);
    return sorted(list);
  }
  function PrizeDial$_get_prior_$ref_4tobro() {
    return constructCallableReference(function (p0) {
      return p0.ph();
    }, 1, 0, 0);
  }
  function PrizeDial$target$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.tb_1;
    var tmp$ret$2 = a.tb_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function PrizeDial() {
    PrizeDial_instance = this;
    this.kh_1 = 50;
    this.lh_1 = 20.0;
    this.mh_1 = 150;
    this.nh_1 = 0.6;
    var tmp = this;
    tmp.oh_1 = lazy(PrizeDial$prior$delegate$lambda);
  }
  protoOf(PrizeDial).ph = function () {
    var tmp0 = this.oh_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('prior', 1, tmp, PrizeDial$_get_prior_$ref_4tobro(), null);
    return tmp0.m1();
  };
  protoOf(PrizeDial).qh = function (scores, prizesLeft, hoursLeft, playersPerHour) {
    if (prizesLeft <= 0)
      return null;
    var expected = playersPerHour * hoursLeft;
    var share = expected <= 0 ? 0.6 : coerceAtMost(prizesLeft / expected, 0.6);
    var seen = takeLast(scores, 150);
    var priorEach = 20.0 / this.ph().j();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(seen, 10));
    var _iterator__ex2g4s = seen.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = to(item, 1.0);
      destination.e(tmp$ret$2);
    }
    var tmp = destination;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ph();
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$5 = to(item_0, priorEach);
      destination_0.e(tmp$ret$5);
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_1 = plus(tmp, destination_0);
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = PrizeDial$target$lambda;
    var tmp$ret$7 = new sam$kotlin_Comparator$0_1(tmp_0);
    var weighted = sortedWith(this_1, tmp$ret$7);
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_1 = weighted.g();
    while (_iterator__ex2g4s_1.h()) {
      var element = _iterator__ex2g4s_1.i();
      var tmp_1 = sum;
      sum = tmp_1 + element.ub_1;
    }
    var goal = sum * share;
    var passed = 0.0;
    var _iterator__ex2g4s_2 = weighted.g();
    while (_iterator__ex2g4s_2.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_2.i();
      var score = _destruct__k2r9zo.vb();
      var weight = _destruct__k2r9zo.wb();
      passed = passed + weight;
      if (passed >= goal)
        return coerceIn_0(imul(roundToInt(score / 50), 50), 50, Score_getInstance().pe_1);
    }
    return 50;
  };
  var PrizeDial_instance;
  function PrizeDial_getInstance() {
    if (PrizeDial_instance == null)
      new PrizeDial();
    return PrizeDial_instance;
  }
  function lengthBits($this, v) {
    return v.rh_1 < 10 ? 8 : 16;
  }
  function capacity($this, v) {
    return ((imul(v.vh_1, 8) - 4 | 0) - lengthBits($this, v) | 0) / 8 | 0;
  }
  function dataCodewords($this, v, bytes) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var bits = ArrayList_init_$Create$();
    dataCodewords$put(bits, 4, 4);
    dataCodewords$put(bits, bytes.j(), lengthBits($this, v));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = bytes.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      dataCodewords$put(bits, element, 8);
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = imul(v.vh_1, 8) - bits.j() | 0;
    // Inline function 'kotlin.repeat' call
    var times = Math.min(4, b);
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        bits.e(0);
      }
       while (inductionVariable < times);
    while (!((bits.j() % 8 | 0) === 0)) {
      // Inline function 'kotlin.collections.plusAssign' call
      bits.e(0);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = chunked(bits, 8);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_0 = this_0.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      // Inline function 'kotlin.collections.fold' call
      var accumulator = 0;
      var _iterator__ex2g4s_1 = item.g();
      while (_iterator__ex2g4s_1.h()) {
        var element_0 = _iterator__ex2g4s_1.i();
        var acc = accumulator;
        accumulator = imul(acc, 2) + element_0 | 0;
      }
      var tmp$ret$10 = accumulator;
      destination.e(tmp$ret$10);
    }
    var out = toMutableList(destination);
    var pad = 236;
    while (out.j() < v.vh_1) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = pad;
      out.e(element_1);
      pad = pad ^ 236 ^ 17;
    }
    return out;
  }
  function interleave($this, v, data) {
    var generator_0 = generator($this, v.sh_1);
    var from = 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = v.th_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      // Inline function 'kotlin.also' call
      var this_1 = data.j1(from, from + item | 0);
      from = from + item | 0;
      destination.e(this_1);
    }
    var blocks = destination;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(blocks, 10));
    var _iterator__ex2g4s_0 = blocks.g();
    while (_iterator__ex2g4s_0.h()) {
      var item_0 = _iterator__ex2g4s_0.i();
      var tmp$ret$7 = remainder(Companion_getInstance_18(), item_0, generator_0);
      destination_0.e(tmp$ret$7);
    }
    var ecc = destination_0;
    // Inline function 'kotlin.collections.mutableListOf' call
    var out = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = max(v.th_1);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _iterator__ex2g4s_1 = blocks.g();
        while (_iterator__ex2g4s_1.h()) {
          var b = _iterator__ex2g4s_1.i();
          if (i < b.j()) {
            // Inline function 'kotlin.collections.plusAssign' call
            var element = b.n(i);
            out.e(element);
          }
        }
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = v.sh_1;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var _iterator__ex2g4s_2 = ecc.g();
        while (_iterator__ex2g4s_2.h()) {
          var e = _iterator__ex2g4s_2.i();
          // Inline function 'kotlin.collections.plusAssign' call
          var element_0 = e[i_0];
          out.e(element_0);
        }
      }
       while (inductionVariable_0 < last_0);
    return out;
  }
  function multiply_0($this, a, b) {
    var product = 0;
    var inductionVariable = 7;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        product = product << 1 ^ imul(product >>> 7 | 0, 285);
        product = product ^ imul((b >>> i | 0) & 1, a);
      }
       while (0 <= inductionVariable);
    return product & 255;
  }
  function generator($this, degree) {
    var g = new Int32Array(degree);
    g[degree - 1 | 0] = 1;
    var root = 1;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < degree)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < degree)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            g[j] = multiply_0(Companion_getInstance_18(), g[j], root);
            if ((j + 1 | 0) < degree) {
              g[j] = g[j] ^ g[j + 1 | 0];
            }
          }
           while (inductionVariable_0 < degree);
        root = multiply_0(Companion_getInstance_18(), root, 2);
      }
       while (inductionVariable < degree);
    return g;
  }
  function remainder($this, data, generator) {
    var r = new Int32Array(generator.length);
    var _iterator__ex2g4s = data.g();
    while (_iterator__ex2g4s.h()) {
      var byte = _iterator__ex2g4s.i();
      var factor = byte ^ r[0];
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = r.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = r;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, r, 0, 1, endIndex);
      r[get_lastIndex(r)] = 0;
      var inductionVariable = 0;
      var last = r.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          r[i] = r[i] ^ multiply_0($this, generator[i], factor);
        }
         while (inductionVariable <= last);
    }
    return r;
  }
  function draw($this, v, codewords, mask) {
    var n = v.wh_1;
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(n);
    while (tmp < n) {
      tmp_0[tmp] = booleanArray(n);
      tmp = tmp + 1 | 0;
    }
    var dark = tmp_0;
    var tmp_1 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(n);
    while (tmp_1 < n) {
      tmp_2[tmp_1] = booleanArray(n);
      tmp_1 = tmp_1 + 1 | 0;
    }
    var fixed = tmp_2;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        draw$set(n, dark, fixed, 6, i, (i % 2 | 0) === 0);
        draw$set(n, dark, fixed, i, 6, (i % 2 | 0) === 0);
      }
       while (inductionVariable < n);
    var _iterator__ex2g4s = listOf_0([to(3, 3), to(n - 4 | 0, 3), to(3, n - 4 | 0)]).g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var cx = _destruct__k2r9zo.vb();
      var cy = _destruct__k2r9zo.wb();
      var inductionVariable_0 = -4;
      if (inductionVariable_0 <= 4)
        do {
          var dy = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var inductionVariable_1 = -4;
          if (inductionVariable_1 <= 4)
            do {
              var dx = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var tmp0 = abs_0(dx);
              // Inline function 'kotlin.comparisons.maxOf' call
              var b = abs_0(dy);
              var ring = Math.max(tmp0, b);
              draw$set(n, dark, fixed, cx + dx | 0, cy + dy | 0, !(ring === 2) && !(ring === 4));
            }
             while (inductionVariable_1 <= 4);
        }
         while (inductionVariable_0 <= 4);
    }
    var _iterator__ex2g4s_0 = v.uh_1.g();
    while (_iterator__ex2g4s_0.h()) {
      var cy_0 = _iterator__ex2g4s_0.i();
      var _iterator__ex2g4s_1 = v.uh_1.g();
      $l$loop: while (_iterator__ex2g4s_1.h()) {
        var cx_0 = _iterator__ex2g4s_1.i();
        var onFinder = cx_0 === 6 && cy_0 === 6 || (cx_0 === 6 && cy_0 === (n - 7 | 0)) || (cx_0 === (n - 7 | 0) && cy_0 === 6);
        if (onFinder)
          continue $l$loop;
        var inductionVariable_2 = -2;
        if (inductionVariable_2 <= 2)
          do {
            var dy_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var inductionVariable_3 = -2;
            if (inductionVariable_3 <= 2)
              do {
                var dx_0 = inductionVariable_3;
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                var tmp_3 = cx_0 + dx_0 | 0;
                var tmp_4 = cy_0 + dy_0 | 0;
                var tmp0_0 = abs_0(dx_0);
                // Inline function 'kotlin.comparisons.maxOf' call
                var b_0 = abs_0(dy_0);
                var tmp$ret$5 = Math.max(tmp0_0, b_0);
                draw$set(n, dark, fixed, tmp_3, tmp_4, !(tmp$ret$5 === 1));
              }
               while (inductionVariable_3 <= 2);
          }
           while (inductionVariable_2 <= 2);
      }
    }
    drawFormat($this, n, mask, Qr$Companion$draw$set$ref(n, dark, fixed));
    if (v.rh_1 >= 7) {
      drawVersion($this, n, v.rh_1, Qr$Companion$draw$set$ref(n, dark, fixed));
    }
    drawData($this, n, codewords, mask, dark, fixed);
    return new Qr(n, dark);
  }
  function drawFormat($this, n, mask, set) {
    var data = 8 | mask;
    var rem = data;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 10)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        rem = rem << 1 ^ imul(rem >>> 9 | 0, 1335);
      }
       while (inductionVariable < 10);
    var bits = (data << 10 | rem) ^ 21522;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 5)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        set(8, i, drawFormat$bit(bits, i));
      }
       while (inductionVariable_0 <= 5);
    set(8, 7, drawFormat$bit(bits, 6));
    set(8, 8, drawFormat$bit(bits, 7));
    set(7, 8, drawFormat$bit(bits, 8));
    var inductionVariable_1 = 9;
    if (inductionVariable_1 < 15)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        set(14 - i_0 | 0, 8, drawFormat$bit(bits, i_0));
      }
       while (inductionVariable_1 < 15);
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 8)
      do {
        var i_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        set((n - 1 | 0) - i_1 | 0, 8, drawFormat$bit(bits, i_1));
      }
       while (inductionVariable_2 < 8);
    var inductionVariable_3 = 8;
    if (inductionVariable_3 < 15)
      do {
        var i_2 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        set(8, (n - 15 | 0) + i_2 | 0, drawFormat$bit(bits, i_2));
      }
       while (inductionVariable_3 < 15);
    set(8, n - 8 | 0, true);
  }
  function drawVersion($this, n, number, set) {
    var rem = number;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        rem = rem << 1 ^ imul(rem >>> 11 | 0, 7973);
      }
       while (inductionVariable < 12);
    var bits = number << 12 | rem;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 18)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var on = ((bits >>> i | 0) & 1) === 1;
        set((n - 11 | 0) + (i % 3 | 0) | 0, i / 3 | 0, on);
        set(i / 3 | 0, (n - 11 | 0) + (i % 3 | 0) | 0, on);
      }
       while (inductionVariable_0 < 18);
  }
  function drawData($this, n, words, mask, dark, fixed) {
    var i = 0;
    var right = n - 1 | 0;
    while (right >= 1) {
      if (right === 6)
        right = 5;
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var vertical = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 <= 1)
            $l$loop: do {
              var j = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var col = right - j | 0;
              var row = ((right + 1 | 0) & 2) === 0 ? (n - 1 | 0) - vertical | 0 : vertical;
              if (fixed[row][col])
                continue $l$loop;
              var on = i < imul(words.j(), 8) && ((words.n(i / 8 | 0) >>> (7 - (i % 8 | 0) | 0) | 0) & 1) === 1;
              dark[row][col] = !!(on ^ masked($this, mask, col, row));
              i = i + 1 | 0;
            }
             while (inductionVariable_0 <= 1);
        }
         while (inductionVariable < n);
      right = right - 2 | 0;
    }
  }
  function masked($this, mask, x, y) {
    switch (mask) {
      case 0:
        return ((x + y | 0) % 2 | 0) === 0;
      case 1:
        return (y % 2 | 0) === 0;
      case 2:
        return (x % 3 | 0) === 0;
      case 3:
        return ((x + y | 0) % 3 | 0) === 0;
      case 4:
        return (((x / 3 | 0) + (y / 2 | 0) | 0) % 2 | 0) === 0;
      case 5:
        return ((imul(x, y) % 2 | 0) + (imul(x, y) % 3 | 0) | 0) === 0;
      case 6:
        return (((imul(x, y) % 2 | 0) + (imul(x, y) % 3 | 0) | 0) % 2 | 0) === 0;
      default:
        return ((((x + y | 0) % 2 | 0) + (imul(x, y) % 3 | 0) | 0) % 2 | 0) === 0;
    }
  }
  function penalty($this, q) {
    var total = 0;
    var inductionVariable = 0;
    var last = q.xh_1;
    if (inductionVariable < last)
      do {
        var a = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _iterator__ex2g4s = listOf_0([false, true]).g();
        while (_iterator__ex2g4s.h()) {
          var vertical = _iterator__ex2g4s.i();
          var run = 0;
          var last_0 = null;
          var inductionVariable_0 = 0;
          var last_1 = q.xh_1;
          if (inductionVariable_0 < last_1)
            do {
              var b = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var on = vertical ? q.zh(a, b) : q.zh(b, a);
              run = on === last_0 ? run + 1 | 0 : 1;
              last_0 = on;
              if (run === 5)
                total = total + 3 | 0;
              else if (run > 5) {
                total = total + 1 | 0;
              }
            }
             while (inductionVariable_0 < last_1);
        }
      }
       while (inductionVariable < last);
    var darkCount = 0;
    var inductionVariable_1 = 0;
    var last_2 = q.xh_1;
    if (inductionVariable_1 < last_2)
      do {
        var r = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        var last_3 = q.xh_1;
        if (inductionVariable_2 < last_3)
          do {
            var c = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            if (q.zh(c, r)) {
              darkCount = darkCount + 1 | 0;
            }
            if (r > 0 && c > 0 && q.zh(c, r) === q.zh(c - 1 | 0, r) && q.zh(c, r) === q.zh(c, r - 1 | 0) && q.zh(c, r) === q.zh(c - 1 | 0, r - 1 | 0))
              total = total + 3 | 0;
          }
           while (inductionVariable_2 < last_3);
      }
       while (inductionVariable_1 < last_2);
    return total + imul(abs_0((imul(darkCount, 100) / imul(q.xh_1, q.xh_1) | 0) - 50 | 0) / 5 | 0, 10) | 0;
  }
  function dataCodewords$put(bits, value, count) {
    var inductionVariable = count - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = (value >>> i | 0) & 1;
        bits.e(element);
      }
       while (0 <= inductionVariable);
  }
  function draw$set(n, dark, fixed, col, row, on) {
    if (!(0 <= col ? col < n : false) || !(0 <= row ? row < n : false))
      return Unit_instance;
    dark[row][col] = on;
    fixed[row][col] = true;
  }
  function Qr$Companion$draw$set$ref($n, $dark, $fixed) {
    return constructCallableReference(function (p0, p1, p2) {
      draw$set($n, $dark, $fixed, p0, p1, p2);
      return Unit_instance;
    }, 3, 0, 1, 'set', [$n, $dark, $fixed]);
  }
  function drawFormat$bit(bits, i) {
    return ((bits >>> i | 0) & 1) === 1;
  }
  function Version(number, eccPerBlock, blocks, align) {
    this.rh_1 = number;
    this.sh_1 = eccPerBlock;
    this.th_1 = blocks;
    this.uh_1 = align;
    this.vh_1 = sum(this.th_1);
    this.wh_1 = 17 + imul(4, this.rh_1) | 0;
  }
  function Companion_18() {
    Companion_instance_18 = this;
    this.ai_1 = listOf_0([new Version(1, 7, listOf(19), emptyList()), new Version(2, 10, listOf(34), listOf_0([6, 18])), new Version(3, 15, listOf(55), listOf_0([6, 22])), new Version(4, 20, listOf(80), listOf_0([6, 26])), new Version(5, 26, listOf(108), listOf_0([6, 30])), new Version(6, 18, listOf_0([68, 68]), listOf_0([6, 34])), new Version(7, 20, listOf_0([78, 78]), listOf_0([6, 22, 38])), new Version(8, 24, listOf_0([97, 97]), listOf_0([6, 24, 42])), new Version(9, 30, listOf_0([116, 116]), listOf_0([6, 26, 46])), new Version(10, 18, listOf_0([68, 68, 69, 69]), listOf_0([6, 28, 50]))]);
  }
  protoOf(Companion_18).bi = function (text) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = encodeToByteArray(text);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(this_0.length);
    var inductionVariable = 0;
    var last = this_0.length;
    while (inductionVariable < last) {
      var item = this_0[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$2 = item & 255;
      destination.e(tmp$ret$2);
    }
    var bytes = destination;
    var tmp0 = this.ai_1;
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (bytes.j() <= capacity(Companion_getInstance_18(), element)) {
          tmp$ret$3 = element;
          break $l$block;
        }
      }
      tmp$ret$3 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$3;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException_init_$Create$_0('' + bytes.j() + ' bytes is too long for a booth QR code');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var v = tmp;
    var codewords = interleave(this, v, dataCodewords(this, v, bytes));
    // Inline function 'kotlin.collections.map' call
    var this_1 = until(0, 8);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var inductionVariable_0 = this_1.ta_1;
    var last_0 = this_1.ua_1;
    if (inductionVariable_0 <= last_0)
      do {
        var item_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var mask = item_0;
        var tmp$ret$7 = draw(Companion_getInstance_18(), v, codewords, mask);
        destination_0.e(tmp$ret$7);
      }
       while (!(item_0 === last_0));
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.minBy' call
      var iterator = destination_0.g();
      if (!iterator.h())
        throw NoSuchElementException_init_$Create$();
      var minElem = iterator.i();
      if (!iterator.h()) {
        tmp$ret$8 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var minValue = penalty(Companion_getInstance_18(), it);
      do {
        var e = iterator.i();
        var v_0 = penalty(Companion_getInstance_18(), e);
        if (compareTo(minValue, v_0) > 0) {
          minElem = e;
          minValue = v_0;
        }
      }
       while (iterator.h());
      tmp$ret$8 = minElem;
    }
    return tmp$ret$8;
  };
  var Companion_instance_18;
  function Companion_getInstance_18() {
    if (Companion_instance_18 == null)
      new Companion_18();
    return Companion_instance_18;
  }
  function Qr(size, dark) {
    Companion_getInstance_18();
    this.xh_1 = size;
    this.yh_1 = dark;
  }
  protoOf(Qr).zh = function (col, row) {
    return this.yh_1[row][col];
  };
  function along($this, distance) {
    var d = coerceIn(distance, 0.0, $this.a());
    var i = coerceAtMost_0(numberToInt(d), $this.uf_1.j() - 2 | 0);
    var a = $this.uf_1.n(i).sc();
    var b = $this.uf_1.n(i + 1 | 0).sc();
    var k = d - i;
    return new Vec(a.lc_1 + (b.lc_1 - a.lc_1) * k, a.mc_1 + (b.mc_1 - a.mc_1) * k);
  }
  function Companion_19() {
    this.ci_1 = 0.28;
  }
  protoOf(Companion_19).di = function (a, b, c) {
    return (c.qc_1 - b.qc_1 | 0) === (b.qc_1 - a.qc_1 | 0) && (c.rc_1 - b.rc_1 | 0) === (b.rc_1 - a.rc_1 | 0);
  };
  var Companion_instance_19;
  function Companion_getInstance_19() {
    return Companion_instance_19;
  }
  function Route(cells, speed) {
    this.uf_1 = cells;
    this.vf_1 = speed;
  }
  protoOf(Route).a = function () {
    return this.uf_1.j() - 1 | 0;
  };
  protoOf(Route).wf = function (time) {
    var d = time * this.vf_1;
    return along(this, d - 0.28).nc(along(this, d + 0.28)).oc(0.5);
  };
  protoOf(Route).xf = function (from, to) {
    var tmp0 = until(1, this.uf_1.j() - 1 | 0);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.o();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.ta_1;
      var last = tmp0.ua_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var i = element;
          var t = i / this.vf_1;
          if (t > from && t < to && !Companion_instance_19.di(this.uf_1.n(i - 1 | 0), this.uf_1.n(i), this.uf_1.n(i + 1 | 0))) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$0 = count;
    }
    return tmp$ret$0;
  };
  function Noise(time, centre, radius) {
    this.gf_1 = time;
    this.hf_1 = centre;
    this.if_1 = radius;
  }
  protoOf(Noise).vb = function () {
    return this.gf_1;
  };
  protoOf(Noise).wb = function () {
    return this.hf_1;
  };
  protoOf(Noise).yc = function () {
    return this.if_1;
  };
  protoOf(Noise).toString = function () {
    return 'Noise(time=' + this.gf_1 + ', centre=' + this.hf_1.toString() + ', radius=' + this.if_1 + ')';
  };
  protoOf(Noise).hashCode = function () {
    var result = getNumberHashCode(this.gf_1);
    result = imul(result, 31) + this.hf_1.hashCode() | 0;
    result = imul(result, 31) + getNumberHashCode(this.if_1) | 0;
    return result;
  };
  protoOf(Noise).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Noise))
      return false;
    if (!equals(this.gf_1, other.gf_1))
      return false;
    if (!this.hf_1.equals(other.hf_1))
      return false;
    if (!equals(this.if_1, other.if_1))
      return false;
    return true;
  };
  var ReadKind_OPENER_instance;
  var ReadKind_ROTATE_instance;
  var ReadKind_SPLIT_instance;
  var ReadKind_FAKE_instance;
  var ReadKind_CLUTCH_instance;
  function values() {
    return [ReadKind_OPENER_getInstance(), ReadKind_ROTATE_getInstance(), ReadKind_SPLIT_getInstance(), ReadKind_FAKE_getInstance(), ReadKind_CLUTCH_getInstance()];
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var ReadKind_entriesInitialized;
  function ReadKind_initEntries() {
    if (ReadKind_entriesInitialized)
      return Unit_instance;
    ReadKind_entriesInitialized = true;
    ReadKind_OPENER_instance = new ReadKind('OPENER', 0, 'Opener', 'They keep moving in the dark.', 1, 3.0, 2.2, 2.1, emptyList(), 1);
    ReadKind_ROTATE_instance = new ReadKind('ROTATE', 1, 'Rotate', 'They will turn. Rings are footsteps.', 1, 3.0, 3.0, 2.4, listOf(0.6), 1);
    ReadKind_SPLIT_instance = new ReadKind('SPLIT', 2, 'Split', 'Two runners. Two calls.', 2, 3.6, 2.8, 2.1, listOf(0.55), 1);
    ReadKind_FAKE_instance = new ReadKind('FAKE', 3, 'Fake', 'This one doubles back.', 1, 2.8, 3.4, 2.5, listOf_0([0.35, 0.72]), 1);
    ReadKind_CLUTCH_instance = new ReadKind('CLUTCH', 4, 'Clutch', 'Three runners. Double points.', 3, 4.2, 3.6, 2.0, listOf_0([0.4, 0.72]), 2);
  }
  var $ENTRIES;
  function ReadKind(name, ordinal, title, hint, runners, watch, dark, speed, noises, weight) {
    Enum.call(this, name, ordinal);
    this.lf_1 = title;
    this.mf_1 = hint;
    this.nf_1 = runners;
    this.of_1 = watch;
    this.pf_1 = dark;
    this.qf_1 = speed;
    this.rf_1 = noises;
    this.sf_1 = weight;
  }
  protoOf(ReadKind).tf = function () {
    return this.of_1 + this.pf_1;
  };
  function Read(kind, arena, routes, noises) {
    this.cf_1 = kind;
    this.df_1 = arena;
    this.ef_1 = routes;
    this.ff_1 = noises;
  }
  protoOf(Read).ei = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ef_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = item.wf(this.cf_1.tf());
      destination.e(tmp$ret$2);
    }
    return destination;
  };
  function walk($this, kind, arena, rng) {
    var steps = numberToInt(kind.tf() * kind.qf_1) + 3 | 0;
    var cells = mutableListOf([rng.fi(arena.ed_1)]);
    // Inline function 'kotlin.collections.plusAssign' call
    var element = rng.fi(arena.nd(cells.n(0)));
    cells.e(element);
    var flipAt = kind.equals(ReadKind_FAKE_getInstance()) ? numberToInt((kind.of_1 + kind.pf_1 * 0.2) * kind.qf_1) + 1 | 0 : -1;
    while (cells.j() <= steps) {
      var here = last(cells);
      var before = cells.n(cells.j() - 2 | 0);
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = arena.nd(here);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element_0 = _iterator__ex2g4s.i();
        if (!element_0.equals(before)) {
          destination.e(element_0);
        }
      }
      var ahead = destination;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_1 = (cells.j() - 1 | 0) === flipAt || ahead.o() ? before : rng.fi(ahead);
      cells.e(element_1);
    }
    return new Route(cells, kind.qf_1);
  }
  function fair($this, kind, route) {
    var turns = route.xf(kind.of_1, kind.tf());
    var tmp0_safe_receiver = lastOrNull(kind.rf_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = kind.of_1 + kind.pf_1 * tmp0_safe_receiver;
    }
    var tmp1_elvis_lhs = tmp;
    var lastNoise = tmp1_elvis_lhs == null ? kind.of_1 : tmp1_elvis_lhs;
    var late = route.xf(lastNoise, kind.tf());
    if (late > 0)
      return false;
    switch (kind.r1_1) {
      case 0:
        return true;
      case 1:
        return 1 <= turns ? turns <= 2 : false;
      default:
        return turns <= 3;
    }
  }
  function ReadFactory() {
    this.ag_1 = 0.45;
    this.bg_1 = 1.0;
    this.cg_1 = 2.5;
    this.dg_1 = 400;
  }
  protoOf(ReadFactory).eg = function (seed) {
    var rng = new Rng(seed);
    var first = rng.gi(Companion_getInstance_13().ld_1.j());
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var tmp$ret$2 = ReadFactory_instance.hi(item, Companion_getInstance_13().ld_1.n((first + i | 0) % Companion_getInstance_13().ld_1.j() | 0), rng);
      destination.e(tmp$ret$2);
    }
    return destination;
  };
  protoOf(ReadFactory).hi = function (kind, arena, rng) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var routes = ArrayList_init_$Create$();
    // Inline function 'kotlin.repeat' call
    var times = kind.nf_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var best = null;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 400)
          $l$loop_0: do {
            var attempt = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var candidate = walk(ReadFactory_instance, kind, arena, rng);
            if (!fair(ReadFactory_instance, kind, candidate))
              continue $l$loop_0;
            best = candidate;
            var tmp$ret$3;
            $l$block_0: {
              // Inline function 'kotlin.collections.all' call
              var tmp;
              if (isInterface(routes, Collection)) {
                tmp = routes.o();
              } else {
                tmp = false;
              }
              if (tmp) {
                tmp$ret$3 = true;
                break $l$block_0;
              }
              var _iterator__ex2g4s = routes.g();
              while (_iterator__ex2g4s.h()) {
                var element = _iterator__ex2g4s.i();
                if (!(element.wf(kind.tf()).pc(candidate.wf(kind.tf())) >= 2.5)) {
                  tmp$ret$3 = false;
                  break $l$block_0;
                }
              }
              tmp$ret$3 = true;
            }
            if (tmp$ret$3)
              break $l$loop_0;
          }
           while (inductionVariable_0 < 400);
        var tmp0 = best;
        var tmp$ret$5;
        $l$block_1: {
          // Inline function 'kotlin.checkNotNull' call
          if (tmp0 == null) {
            var message = 'no fair route for ' + kind.toString() + ' on ' + arena.bd_1;
            throw IllegalStateException_init_$Create$_0(toString_1(message));
          } else {
            tmp$ret$5 = tmp0;
            break $l$block_1;
          }
        }
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = tmp$ret$5;
        routes.e(element_0);
      }
       while (inductionVariable < times);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(routes, 10));
    var _iterator__ex2g4s_0 = routes.g();
    while (_iterator__ex2g4s_0.h()) {
      var item = _iterator__ex2g4s_0.i();
      // Inline function 'kotlin.collections.map' call
      var this_0 = kind.rf_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_1 = this_0.g();
      while (_iterator__ex2g4s_1.h()) {
        var item_0 = _iterator__ex2g4s_1.i();
        var time = kind.of_1 + kind.pf_1 * item_0;
        var p = item.wf(time);
        var centre = new Vec(p.lc_1 + rng.ii(-0.45, 0.45), p.mc_1 + rng.ii(-0.45, 0.45));
        var tmp$ret$13 = new Noise(time, centre, 1.0);
        destination_0.e(tmp$ret$13);
      }
      destination.e(destination_0);
    }
    var noises = destination;
    return new Read(kind, arena, routes, noises);
  };
  var ReadFactory_instance;
  function ReadFactory_getInstance() {
    return ReadFactory_instance;
  }
  function ReadKind_OPENER_getInstance() {
    ReadKind_initEntries();
    return ReadKind_OPENER_instance;
  }
  function ReadKind_ROTATE_getInstance() {
    ReadKind_initEntries();
    return ReadKind_ROTATE_instance;
  }
  function ReadKind_SPLIT_getInstance() {
    ReadKind_initEntries();
    return ReadKind_SPLIT_instance;
  }
  function ReadKind_FAKE_getInstance() {
    ReadKind_initEntries();
    return ReadKind_FAKE_instance;
  }
  function ReadKind_CLUTCH_getInstance() {
    ReadKind_initEntries();
    return ReadKind_CLUTCH_instance;
  }
  function Rng(seed) {
    this.af_1 = seed;
  }
  protoOf(Rng).g8 = function () {
    this.af_1 = this.af_1 + 1831565813 | 0;
    var t = this.af_1;
    t = imul(t ^ (t >>> 15 | 0), t | 1);
    t = t ^ (t + imul(t ^ (t >>> 7 | 0), t | 61) | 0);
    return t ^ (t >>> 14 | 0);
  };
  protoOf(Rng).bf = function () {
    return toNumber(bitwiseAnd(fromInt(this.g8()), new Long(-1, 0))) / 4.294967296E9;
  };
  protoOf(Rng).gi = function (bound) {
    return numberToInt(this.bf() * bound);
  };
  protoOf(Rng).ii = function (low, high) {
    return low + (high - low) * this.bf();
  };
  protoOf(Rng).fi = function (items) {
    return items.n(this.gi(items.j()));
  };
  protoOf(Rng).yf = function () {
    var sum = 0.0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sum = sum + this.bf();
      }
       while (inductionVariable < 12);
    return sum - 6.0;
  };
  function Call(spot, nerve) {
    this.eh_1 = spot;
    this.fh_1 = nerve;
  }
  protoOf(Call).toString = function () {
    return 'Call(spot=' + this.eh_1.toString() + ', nerve=' + this.fh_1 + ')';
  };
  protoOf(Call).hashCode = function () {
    var result = this.eh_1.hashCode();
    result = imul(result, 31) + getNumberHashCode(this.fh_1) | 0;
    return result;
  };
  protoOf(Call).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Call))
      return false;
    if (!this.eh_1.equals(other.eh_1))
      return false;
    if (!equals(this.fh_1, other.fh_1))
      return false;
    return true;
  };
  function CallResult(call, answer, miss, points) {
    this.ji_1 = call;
    this.ki_1 = answer;
    this.li_1 = miss;
    this.mi_1 = points;
  }
  protoOf(CallResult).ni = function () {
    return !(this.li_1 == null) && this.li_1 <= 0.5;
  };
  protoOf(CallResult).toString = function () {
    return 'CallResult(call=' + toString_0(this.ji_1) + ', answer=' + this.ki_1.toString() + ', miss=' + this.li_1 + ', points=' + this.mi_1 + ')';
  };
  protoOf(CallResult).hashCode = function () {
    var result = this.ji_1 == null ? 0 : this.ji_1.hashCode();
    result = imul(result, 31) + this.ki_1.hashCode() | 0;
    result = imul(result, 31) + (this.li_1 == null ? 0 : getNumberHashCode(this.li_1)) | 0;
    result = imul(result, 31) + this.mi_1 | 0;
    return result;
  };
  protoOf(CallResult).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CallResult))
      return false;
    if (!equals(this.ji_1, other.ji_1))
      return false;
    if (!this.ki_1.equals(other.ki_1))
      return false;
    if (!equals(this.li_1, other.li_1))
      return false;
    if (!(this.mi_1 === other.mi_1))
      return false;
    return true;
  };
  function ReadResult(kind, calls) {
    this.gg_1 = kind;
    this.hg_1 = calls;
  }
  protoOf(ReadResult).ig = function () {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = this.hg_1.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.mi_1 | 0;
    }
    return sum;
  };
  protoOf(ReadResult).ih = function () {
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = this.hg_1;
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_safe_receiver = element.li_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.e(tmp0_safe_receiver);
      }
    }
    return minOrNull(destination);
  };
  protoOf(ReadResult).toString = function () {
    return 'ReadResult(kind=' + this.gg_1.toString() + ', calls=' + toString_1(this.hg_1) + ')';
  };
  protoOf(ReadResult).hashCode = function () {
    var result = this.gg_1.hashCode();
    result = imul(result, 31) + hashCode_0(this.hg_1) | 0;
    return result;
  };
  protoOf(ReadResult).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ReadResult))
      return false;
    if (!this.gg_1.equals(other.gg_1))
      return false;
    if (!equals(this.hg_1, other.hg_1))
      return false;
    return true;
  };
  function permutations($this, items) {
    var tmp;
    if (items.j() <= 1) {
      tmp = listOf(items);
    } else {
      // Inline function 'kotlin.collections.flatMap' call
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = items.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        // Inline function 'kotlin.collections.map' call
        var this_0 = permutations(Score_getInstance(), minus(items, element));
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
        var _iterator__ex2g4s_0 = this_0.g();
        while (_iterator__ex2g4s_0.h()) {
          var item = _iterator__ex2g4s_0.i();
          var tmp$ret$5 = plus(listOf(element), item);
          destination_0.e(tmp$ret$5);
        }
        var list = destination_0;
        addAll(destination, list);
      }
      tmp = destination;
    }
    return tmp;
  }
  function sam$kotlin_Comparator$0_2(function_0) {
    this.oi_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).r7 = function (a, b) {
    return this.oi_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).a2 = function () {
    return this.oi_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function Score$score$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = a.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp = sum;
      sum = tmp + element.mi_1 | 0;
    }
    var tmp_0 = sum;
    // Inline function 'kotlin.collections.sumOf' call
    var sum_0 = 0;
    var _iterator__ex2g4s_0 = b.g();
    while (_iterator__ex2g4s_0.h()) {
      var element_0 = _iterator__ex2g4s_0.i();
      var tmp_1 = sum_0;
      sum_0 = tmp_1 + element_0.mi_1 | 0;
    }
    var tmp$ret$4 = sum_0;
    return compareValues(tmp_0, tmp$ret$4);
  }
  function Score$score$lambda_0($this) {
    return function (a, b) {
      var previousCompare = $this.compare(a, b);
      var tmp;
      if (!(previousCompare === 0)) {
        tmp = previousCompare;
      } else {
        // Inline function 'kotlin.comparisons.compareValuesBy' call
        // Inline function 'kotlin.collections.sumOf' call
        var sum = 0;
        var _iterator__ex2g4s = a.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          var tmp_0 = sum;
          var tmp0_elvis_lhs = element.li_1;
          sum = tmp_0 + (tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs);
        }
        var tmp_1 = -sum;
        // Inline function 'kotlin.collections.sumOf' call
        var sum_0 = 0;
        var _iterator__ex2g4s_0 = b.g();
        while (_iterator__ex2g4s_0.h()) {
          var element_0 = _iterator__ex2g4s_0.i();
          var tmp_2 = sum_0;
          var tmp0_elvis_lhs_0 = element_0.li_1;
          sum_0 = tmp_2 + (tmp0_elvis_lhs_0 == null ? 0.0 : tmp0_elvis_lhs_0);
        }
        var tmp$ret$4 = -sum_0;
        tmp = compareValues(tmp_1, tmp$ret$4);
      }
      return tmp;
    };
  }
  function Score() {
    Score_instance = this;
    this.le_1 = 0.5;
    this.me_1 = 4.0;
    this.ne_1 = 1000.0;
    this.oe_1 = 0.25;
    var tmp = this;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = get_entries().g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp_0 = sum;
      sum = tmp_0 + numberToInt(1000.0 * element.sf_1 * (1 + 0.25)) | 0;
    }
    tmp.pe_1 = sum;
  }
  protoOf(Score).pi = function (miss) {
    if (miss <= 0.5)
      return 1.0;
    if (miss >= 4.0)
      return 0.0;
    var k = 1 - (miss - 0.5) / (4.0 - 0.5);
    return k * (0.4 + 0.6 * k);
  };
  protoOf(Score).fg = function (read, calls) {
    var answers = read.ei();
    var each = 1000.0 * read.cf_1.sf_1 / answers.j();
    // Inline function 'kotlin.collections.map' call
    var this_0 = permutations(this, toList(get_indices_0(answers)));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      // Inline function 'kotlin.collections.map' call
      var this_1 = get_indices_0(answers);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var inductionVariable = this_1.ta_1;
      var last = this_1.ua_1;
      if (inductionVariable <= last)
        do {
          var item_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var a = item_0;
          var call = getOrNull_0(calls, item.n(a));
          var tmp1_safe_receiver = call == null ? null : call.eh_1;
          var miss = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.pc(answers.n(a));
          var points = call == null || miss == null ? 0.0 : each * Score_getInstance().pi(miss) * (1 + 0.25 * coerceIn(call.fh_1, 0.0, 1.0));
          var tmp$ret$5 = new CallResult(call, answers.n(a), miss, numberToInt(points));
          destination_0.e(tmp$ret$5);
        }
         while (!(item_0 === last));
      destination.e(destination_0);
    }
    var tmp = destination;
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = Score$score$lambda;
    // Inline function 'kotlin.comparisons.thenBy' call
    var this_2 = new sam$kotlin_Comparator$0_2(tmp_0);
    var tmp_1 = Score$score$lambda_0(this_2);
    var tmp$ret$7 = new sam$kotlin_Comparator$0_2(tmp_1);
    var best = maxWith(tmp, tmp$ret$7);
    return new ReadResult(read.cf_1, best);
  };
  var Score_instance;
  function Score_getInstance() {
    if (Score_instance == null)
      new Score();
    return Score_instance;
  }
  function Companion_20() {
    this.qi_1 = 3600000.0;
    this.ri_1 = 45.0;
    this.si_1 = 'last-seen.booth';
    this.ti_1 = 'last-seen.scores';
  }
  var Companion_instance_20;
  function Companion_getInstance_20() {
    return Companion_instance_20;
  }
  function save$flag(b) {
    return b ? '1' : '0';
  }
  function Booth$save$lambda(it) {
    return replace(it, '\n', ' ');
  }
  function Booth() {
    this.ui_1 = 'Booth';
    this.vi_1 = false;
    this.wi_1 = 40;
    this.xi_1 = 0.0;
    this.yi_1 = '';
    this.zi_1 = true;
    this.aj_1 = false;
    this.bj_1 = '';
    this.cj_1 = new Board();
    this.dj_1 = true;
  }
  protoOf(Booth).ej = function () {
    return coerceAtLeast((this.xi_1 - now()) / 3600000.0, 0.0);
  };
  protoOf(Booth).fj = function (hours) {
    this.xi_1 = now() + hours * 3600000.0;
  };
  protoOf(Booth).gj = function () {
    if (!this.vi_1 || this.ej() <= 0)
      return null;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.cj_1.ee_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var tmp$ret$2 = item.ud_1;
      destination.e(tmp$ret$2);
    }
    var scores = destination;
    var tmp = PrizeDial_getInstance();
    var tmp_0 = this.wi_1;
    var tmp_1 = this.ej();
    var tmp0_elvis_lhs = this.cj_1.je(now());
    return tmp.qh(scores, tmp_0, tmp_1, tmp0_elvis_lhs == null ? 45.0 : tmp0_elvis_lhs);
  };
  protoOf(Booth).hj = function (entry) {
    this.cj_1.fe(entry);
    this.ij();
  };
  protoOf(Booth).jj = function () {
    this.cj_1 = new Board();
    this.ij();
  };
  protoOf(Booth).kj = function () {
    var tmp;
    try {
      var tmp0_safe_receiver = localStorage.getItem('last-seen.booth');
      tmp = to(tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['\n']), localStorage.getItem('last-seen.scores'));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        this.dj_1 = false;
        return Unit_instance;
      } else {
        throw $p;
      }
    }
    var saved = tmp;
    var tmp1_safe_receiver = saved.ub_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this.cj_1 = Companion_instance_15.pd(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = saved.tb_1;
    var tmp_1;
    if (tmp2_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_1 = tmp2_elvis_lhs;
    }
    var s = tmp_1;
    if (s.j() < 7)
      return Unit_instance;
    this.ui_1 = s.n(0);
    this.vi_1 = s.n(1) === '1';
    var tmp_2 = this;
    var tmp3_elvis_lhs = toIntOrNull(s.n(2));
    tmp_2.wi_1 = tmp3_elvis_lhs == null ? this.wi_1 : tmp3_elvis_lhs;
    var tmp_3 = this;
    var tmp4_elvis_lhs = toDoubleOrNull(s.n(3));
    tmp_3.xi_1 = tmp4_elvis_lhs == null ? 0.0 : tmp4_elvis_lhs;
    this.yi_1 = s.n(4);
    this.zi_1 = s.n(5) === '1';
    this.aj_1 = s.n(6) === '1';
    var tmp_4 = this;
    // Inline function 'kotlin.collections.getOrElse' call
    var tmp_5;
    if (0 <= 7 ? 7 < s.j() : false) {
      tmp_5 = s.n(7);
    } else {
      tmp_5 = '';
    }
    tmp_4.bj_1 = tmp_5;
  };
  protoOf(Booth).ij = function () {
    var settings = listOf_0([this.ui_1, save$flag(this.vi_1), '' + this.wi_1, '' + this.xi_1, this.yi_1, save$flag(this.zi_1), save$flag(this.aj_1), this.bj_1]);
    var tmp = this;
    var tmp_0;
    try {
      var tmp_1 = localStorage;
      tmp_1.setItem('last-seen.booth', joinToString_0(settings, '\n', VOID, VOID, VOID, VOID, Booth$save$lambda));
      localStorage.setItem('last-seen.scores', this.cj_1.yd());
      tmp_0 = true;
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = false;
      } else {
        throw $p;
      }
      tmp_0 = tmp_2;
    }
    tmp.dj_1 = tmp_0;
  };
  function byId(id) {
    var tmp0_elvis_lhs = document.getElementById(id);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'missing #' + id;
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function today() {
    // Inline function 'kotlin.js.unsafeCast' call
    return (new Date()).setHours(0, 0, 0, 0);
  }
  function now() {
    // Inline function 'kotlin.js.unsafeCast' call
    return Date.now();
  }
  function read($this) {
    var tmp = $this.lj_1;
    // Inline function 'kotlin.text.trim' call
    var this_0 = byId('host-event').value;
    // Inline function 'kotlin.text.ifEmpty' call
    var this_1 = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var tmp_0;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(this_1) === 0) {
      tmp_0 = 'Booth';
    } else {
      tmp_0 = this_1;
    }
    tmp.ui_1 = tmp_0;
    $this.lj_1.vi_1 = byId('host-prizes-on').checked;
    var tmp_1 = $this.lj_1;
    var tmp0_safe_receiver = toIntOrNull(byId('host-prizes').value);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : coerceIn_0(tmp0_safe_receiver, 0, 9999);
    tmp_1.wi_1 = tmp1_elvis_lhs == null ? $this.lj_1.wi_1 : tmp1_elvis_lhs;
    var tmp2_safe_receiver = toDoubleOrNull(byId('host-hours').value);
    var hours = tmp2_safe_receiver == null ? null : coerceIn(tmp2_safe_receiver, 0.1, 24.0);
    if (!(hours == null) && !(oneDecimal(hours) === oneDecimal($this.lj_1.ej()))) {
      $this.lj_1.fj(hours);
    }
    var tmp_2 = $this.lj_1;
    // Inline function 'kotlin.text.trim' call
    var this_2 = byId('host-link').value;
    tmp_2.yi_1 = toString_1(trim(isCharSequence(this_2) ? this_2 : THROW_CCE()));
    var tmp_3 = $this.lj_1;
    // Inline function 'kotlin.text.trim' call
    var this_3 = byId('host-code').value;
    tmp_3.bj_1 = toString_1(trim(isCharSequence(this_3) ? this_3 : THROW_CCE()));
    $this.lj_1.zi_1 = byId('host-sound').checked;
    $this.lj_1.aj_1 = byId('host-calm').checked;
    $this.lj_1.ij();
    $this.mj_1();
    paint($this);
  }
  function paint($this) {
    var target = $this.lj_1.gj();
    var tmp = byId('dial');
    var tmp_0;
    if (target == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = grouped(target);
    }
    var tmp1_elvis_lhs = tmp_0;
    tmp.textContent = tmp1_elvis_lhs == null ? 'Off' : tmp1_elvis_lhs;
    var rate = $this.lj_1.cj_1.je(now());
    var tmp_1 = byId('dial-note');
    var tmp_2;
    if (!$this.lj_1.vi_1) {
      tmp_2 = 'Turn prizes on and the game sets the score to beat.';
    } else if (target == null) {
      tmp_2 = 'No prizes left, or the booth has closed.';
    } else {
      var pace = 'about ' + numberToInt(rate == null ? 45.0 : rate) + ' plays an hour' + (rate == null ? ' (a guess until the queue can be measured)' : '');
      tmp_2 = 'Set for ' + $this.lj_1.wi_1 + ' prizes over ' + oneDecimal($this.lj_1.ej()) + ' hours at ' + pace + '. It moves with the crowd.';
    }
    tmp_1.textContent = tmp_2;
    byId('host-prize-fields').classList.toggle('off', !$this.lj_1.vi_1);
    byId('stat-plays').textContent = grouped($this.lj_1.cj_1.ee_1.j());
    var tmp_3 = byId('stat-rate');
    var tmp4_safe_receiver = rate == null ? null : numberToInt(rate);
    var tmp5_elvis_lhs = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.toString();
    tmp_3.textContent = tmp5_elvis_lhs == null ? 'Not yet' : tmp5_elvis_lhs;
    var tmp_4 = byId('stat-won');
    var tmp0 = $this.lj_1.cj_1.ee_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_5;
      if (isInterface(tmp0, Collection)) {
        tmp_5 = tmp0.o();
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        tmp$ret$2 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.g();
      while (_iterator__ex2g4s.h()) {
        var element = _iterator__ex2g4s.i();
        if (element.xd_1) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$2 = count;
    }
    tmp_4.textContent = grouped(tmp$ret$2);
    var csv = byId('host-export');
    csv.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent($this.lj_1.cj_1.ke());
    csv.download = 'last-seen-scores.csv';
  }
  function HostPanel$wire$lambda$lambda(this$0, $mine) {
    return function () {
      var tmp;
      if (this$0.oj_1 === $mine) {
        this$0.pj();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda(this$0) {
    return function (it) {
      this$0.oj_1 = this$0.oj_1 + 1 | 0;
      var mine = this$0.oj_1;
      var tmp = window;
      tmp.setTimeout(HostPanel$wire$lambda$lambda(this$0, mine), 1500);
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_0(this$0) {
    return function (it) {
      var _unary__edvuaz = this$0.oj_1;
      this$0.oj_1 = _unary__edvuaz + 1 | 0;
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_1(this$0) {
    return function (it) {
      var _unary__edvuaz = this$0.oj_1;
      this$0.oj_1 = _unary__edvuaz + 1 | 0;
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_2(this$0) {
    return function (it) {
      this$0.qj();
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_3(this$0) {
    return function (it) {
      read(this$0);
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_4(this$0) {
    return function (it) {
      it.preventDefault();
      this$0.qj();
      return Unit_instance;
    };
  }
  function HostPanel$wire$lambda_5(this$0) {
    return function (it) {
      var tmp;
      if (window.confirm('Clear all ' + this$0.lj_1.cj_1.ee_1.j() + ' scores? Export them first if you need them.')) {
        this$0.lj_1.jj();
        paint(this$0);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function HostPanel(booth, changed) {
    this.lj_1 = booth;
    this.mj_1 = changed;
    this.nj_1 = false;
    this.oj_1 = 0;
  }
  protoOf(HostPanel).rj = function () {
    var name = byId('event');
    name.addEventListener('pointerdown', HostPanel$wire$lambda(this));
    var _iterator__ex2g4s = listOf_0(['pointerup', 'pointerleave', 'pointercancel']).g();
    while (_iterator__ex2g4s.h()) {
      var end = _iterator__ex2g4s.i();
      name.addEventListener(end, HostPanel$wire$lambda_0(this));
    }
    name.addEventListener('click', HostPanel$wire$lambda_1(this));
    var tmp = byId('host-close');
    tmp.addEventListener('click', HostPanel$wire$lambda_2(this));
    var tmp_0 = byId('host-form');
    tmp_0.addEventListener('input', HostPanel$wire$lambda_3(this));
    var tmp_1 = byId('host-form');
    tmp_1.addEventListener('submit', HostPanel$wire$lambda_4(this));
    var tmp_2 = byId('host-clear');
    tmp_2.addEventListener('click', HostPanel$wire$lambda_5(this));
  };
  protoOf(HostPanel).pj = function () {
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = this.lj_1.bj_1;
    if (charSequenceLength(this_0) > 0) {
      tmp = !(window.prompt('Host code') === this.lj_1.bj_1);
    } else {
      tmp = false;
    }
    if (tmp)
      return Unit_instance;
    this.nj_1 = true;
    byId('host-event').value = this.lj_1.ui_1;
    byId('host-prizes-on').checked = this.lj_1.vi_1;
    byId('host-prizes').value = this.lj_1.wi_1.toString();
    byId('host-hours').value = this.lj_1.ej() > 0 ? oneDecimal(this.lj_1.ej()) : '6';
    byId('host-link').value = this.lj_1.yi_1;
    byId('host-code').value = this.lj_1.bj_1;
    byId('host-sound').checked = this.lj_1.zi_1;
    byId('host-calm').checked = this.lj_1.aj_1;
    byId('host').hidden = false;
    paint(this);
    byId('host-event').focus();
  };
  protoOf(HostPanel).qj = function () {
    this.nj_1 = false;
    byId('host').hidden = true;
    this.mj_1();
  };
  function main() {
    (new App()).pk();
  }
  var Screen_ATTRACT_instance;
  var Screen_PLAY_instance;
  var Screen_RESULT_instance;
  var Screen_DUEL_RESULT_instance;
  var Screen_entriesInitialized;
  function Screen_initEntries() {
    if (Screen_entriesInitialized)
      return Unit_instance;
    Screen_entriesInitialized = true;
    Screen_ATTRACT_instance = new Screen('ATTRACT', 0);
    Screen_PLAY_instance = new Screen('PLAY', 1);
    Screen_RESULT_instance = new Screen('RESULT', 2);
    Screen_DUEL_RESULT_instance = new Screen('DUEL_RESULT', 3);
  }
  function Screen(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function settingsChanged($this) {
    $this.vj_1.uk($this.wj_1.zi_1);
    document.documentElement.classList.toggle('calm', calm($this));
    if ($this.zj_1.equals(Screen_ATTRACT_getInstance())) {
      paintAttract($this);
    }
  }
  function calm($this) {
    return $this.wj_1.aj_1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function show($this, next) {
    $this.zj_1 = next;
    $this.gk_1 = 0.0;
    var tmp = document.body;
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = next.q1_1.toLowerCase();
    tmp.setAttribute('data-screen', replace_0(tmp$ret$0, _Char___init__impl__6a9atx(95), _Char___init__impl__6a9atx(45)));
    document.body.setAttribute('data-seats', $this.ak_1.ng_1.j().toString());
  }
  function attract($this) {
    newDemo($this);
    show($this, Screen_ATTRACT_getInstance());
    paintAttract($this);
    byId('play').focus();
  }
  function newDemo($this) {
    $this.ak_1 = new Match(Default_getInstance().g8());
    $this.bk_1 = new Demo($this.ak_1);
    var tmp = $this.ak_1;
    tmp.rg_1 = App$newDemo$lambda;
  }
  function paintAttract($this) {
    byId('event').textContent = $this.wj_1.ui_1;
    var prize = $this.wj_1.gj();
    byId('prize').hidden = prize == null;
    var tmp = byId('prize-score');
    var tmp_0;
    if (prize == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = grouped(prize);
    }
    tmp.textContent = tmp_0;
    var c = $this.ck_1;
    byId('dare').hidden = c == null;
    if (!(c == null)) {
      byId('dare').textContent = c.se_1 + ' scored ' + grouped(c.re_1) + ' on five reads. Same five for you.';
    }
    board(byId('board'), $this.wj_1.cj_1.ge(8, today()));
    var tmp_1 = byId('board-empty');
    // Inline function 'kotlin.collections.isNotEmpty' call
    tmp_1.hidden = !$this.wj_1.cj_1.ge(1, today()).o();
    byId('storage').hidden = $this.wj_1.dj_1;
  }
  function begin($this, seats) {
    $this.vj_1.vk();
    var tmp = $this;
    var tmp_0;
    if (seats === 1) {
      var tmp0_safe_receiver = $this.ck_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.qe_1;
      tmp_0 = tmp1_elvis_lhs == null ? Default_getInstance().g8() : tmp1_elvis_lhs;
    } else {
      tmp_0 = Default_getInstance().g8();
    }
    tmp.ak_1 = new Match(tmp_0, seats);
    var tmp_1 = $this.ak_1;
    tmp_1.rg_1 = App$phaseChanged$ref($this);
    $this.hk_1 = seats === 1 ? $this.wj_1.gj() : null;
    fill($this.ik_1, null);
    $this.jk_1.i2();
    $this.ok_1 = listOf_0([0.0, 0.0]);
    show($this, Screen_PLAY_getInstance());
    byId('goal').hidden = ($this.hk_1 == null && $this.ck_1 == null);
    var tmp_2 = byId('goal-label');
    var tmp_3;
    if (!($this.hk_1 == null)) {
      tmp_3 = 'Prize at';
    } else {
      var tmp2_safe_receiver = $this.ck_1;
      tmp_3 = '' + (tmp2_safe_receiver == null ? null : tmp2_safe_receiver.se_1) + ' scored';
    }
    tmp_2.textContent = tmp_3;
    var tmp_4 = byId('goal-score');
    var tmp3_elvis_lhs = $this.hk_1;
    var tmp_5;
    if (tmp3_elvis_lhs == null) {
      var tmp4_safe_receiver = $this.ck_1;
      tmp_5 = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.re_1;
    } else {
      tmp_5 = tmp3_elvis_lhs;
    }
    var tmp5_safe_receiver = tmp_5;
    var tmp_6;
    if (tmp5_safe_receiver == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_6 = grouped(tmp5_safe_receiver);
    }
    tmp_4.textContent = tmp_6;
    phaseChanged($this, Phase_READY_getInstance());
  }
  function phaseChanged($this, phase) {
    var kind = $this.ak_1.sg().cf_1;
    var tmp = document.body;
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = phase.q1_1.toLowerCase();
    tmp.setAttribute('data-phase', tmp$ret$0);
    switch (phase.r1_1) {
      case 0:
        if ($this.ak_1.hh())
          return attract($this);
        $this.mk_1 = 0;
        $this.nk_1 = 0;
        byId('read-number').textContent = 'Read ' + ($this.ak_1.og_1 + 1 | 0) + ' of ' + $this.ak_1.mg_1.j() + ', ' + $this.ak_1.sg().df_1.bd_1;
        byId('read-title').textContent = kind.lf_1;
        byId('read-hint').textContent = kind.mf_1;
        // Inline function 'kotlin.collections.forEachIndexed' call

        var index = 0;
        var _iterator__ex2g4s = get_entries().g();
        while (_iterator__ex2g4s.h()) {
          var item = _iterator__ex2g4s.i();
          var _unary__edvuaz = index;
          index = _unary__edvuaz + 1 | 0;
          var i = checkIndexOverflow(_unary__edvuaz);
          byId('pip-' + i).className = i < $this.ak_1.og_1 ? 'done' : i === $this.ak_1.og_1 ? 'now' : '';
        }

        cue($this, 'Find ' + (kind.nf_1 === 1 ? 'the runner' : 'the runners'));
        break;
      case 1:
        cue($this, 'Watch');
        break;
      case 2:
        $this.vj_1.wk();
        cue($this, listOf_0(['Where will they be?', 'Where will both be?', 'Where will all three be?']).n(kind.nf_1 - 1 | 0));
        // Inline function 'kotlin.collections.forEach' call

        var progression = get_indices($this.ik_1);
        var inductionVariable = progression.ta_1;
        var last_0 = progression.ua_1;
        if (inductionVariable <= last_0)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var it = element;
            if (!($this.ik_1[it] == null)) {
              $this.ik_1[it] = new Vec(6.5, 6.5);
            }
          }
           while (!(element === last_0));
        break;
      case 3:
        $this.vj_1.xk();
        // Inline function 'kotlin.collections.maxOf' call

        var iterator = $this.ak_1.ng_1.g();
        if (!iterator.h())
          throw NoSuchElementException_init_$Create$();
        var it_0 = iterator.i();
        var maxValue = last(it_0.kg_1).ig();
        while (iterator.h()) {
          var it_1 = iterator.i();
          var v = last(it_1.kg_1).ig();
          if (compareTo(maxValue, v) < 0) {
            maxValue = v;
          }
        }

        var points = maxValue;
        $this.vj_1.yk(points / (1000.0 * kind.sf_1));
        cue($this, verdictLine($this));
        $this.jk_1.i2();
        break;
      case 4:
        finish($this);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
  function verdictLine($this) {
    if ($this.ak_1.ng_1.j() === 2) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = $this.ak_1.ng_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$2 = last(item.kg_1).ig();
        destination.e(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.component1' call
      var a = destination.n(0);
      // Inline function 'kotlin.collections.component2' call
      var b = destination.n(1);
      return a === b ? 'Dead heat' : a > b ? 'Blue takes it' : 'Yellow takes it';
    }
    var r = last($this.ak_1.ng_1.n(0).kg_1);
    if (r.ih() == null)
      return 'No call';
    var tmp;
    var tmp0 = r.hg_1;
    var tmp$ret$5;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(tmp0, Collection)) {
        tmp_0 = tmp0.o();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$5 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element = _iterator__ex2g4s_0.i();
        if (!element.ni()) {
          tmp$ret$5 = false;
          break $l$block_0;
        }
      }
      tmp$ret$5 = true;
    }
    if (tmp$ret$5) {
      tmp = 'Dead on';
    } else {
      if (r.ig() >= imul(700, r.gg_1.sf_1)) {
        tmp = 'Good read';
      } else {
        if (r.ig() >= imul(330, r.gg_1.sf_1)) {
          tmp = 'Close';
        } else {
          tmp = 'Lost them';
        }
      }
    }
    return tmp;
  }
  function cue($this, text) {
    byId('cue').textContent = text;
  }
  function finish($this) {
    if ($this.ak_1.ng_1.j() === 2) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = $this.ak_1.ng_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.g();
      while (_iterator__ex2g4s.h()) {
        var item = _iterator__ex2g4s.i();
        var tmp$ret$2 = item.tf();
        destination.e(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.component1' call
      var a = destination.n(0);
      // Inline function 'kotlin.collections.component2' call
      var b = destination.n(1);
      byId('duel-title').textContent = a === b ? 'Dead heat' : a > b ? 'Blue wins' : 'Yellow wins';
      byId('duel-a').textContent = grouped(a);
      byId('duel-b').textContent = grouped(b);
      show($this, Screen_DUEL_RESULT_getInstance());
      byId('rematch').focus();
      $this.vj_1.zk();
      return Unit_instance;
    }
    var goal = $this.hk_1;
    var won = !(goal == null) && $this.ak_1.ng_1.n(0).tf() >= goal && $this.wj_1.wi_1 > 0;
    if (won) {
      var _receiver__tnumb7 = $this.wj_1;
      _receiver__tnumb7.wi_1 = _receiver__tnumb7.wi_1 - 1 | 0;
      $this.vj_1.zk();
    }
    $this.yj_1.el($this.ak_1, goal, won, $this.ck_1);
    show($this, Screen_RESULT_getInstance());
  }
  function frame($this, ms) {
    // Inline function 'kotlin.math.max' call
    var b = (ms - $this.fk_1) / 1000;
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(0.0, b);
    var dt = Math.min(0.25, b_0);
    $this.fk_1 = ms;
    $this.ek_1 = $this.ek_1 + dt;
    if (!$this.xj_1.nj_1 && !document.hidden) {
      advance($this, dt);
    }
    draw_0($this, dt);
    var tmp = window;
    tmp.requestAnimationFrame(App$frame$ref($this));
  }
  function advance($this, dt) {
    switch ($this.zj_1.r1_1) {
      case 0:
        $this.ak_1.ch(dt);
        $this.bk_1.hl();
        if ($this.ak_1.pg_1.equals(Phase_DONE_getInstance())) {
          newDemo($this);
        }

        break;
      case 1:
        $this.ak_1.ch(dt);
        if (!$this.zj_1.equals(Screen_PLAY_getInstance()))
          return Unit_instance;
        moveCursors($this, dt);
        listen($this);
        score($this, dt);
        break;
      default:
        $this.gk_1 = $this.gk_1 + dt;
        if ($this.gk_1 > 40.0) {
          $this.yj_1.il();
          attract($this);
        }

        var tmp = byId('idle').style;
        // Inline function 'kotlin.math.max' call

        var b = 1 - $this.gk_1 / 40.0;
        var tmp$ret$0 = Math.max(0.0, b);
        tmp.setProperty('--left', '' + tmp$ret$0);
        break;
    }
    gamepadButtons($this);
  }
  function listen($this) {
    var read = $this.ak_1.sg();
    if ($this.ak_1.pg_1.equals(Phase_WATCH_getInstance())) {
      var steps = numberToInt($this.ak_1.ah() * read.cf_1.qf_1 * 2);
      if (steps > $this.mk_1) {
        $this.mk_1 = steps;
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = read.ef_1.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          $this.vj_1.jl(element.wf($this.ak_1.ah()).lc_1 / 6.5 - 1, false);
        }
      }
    }
    if ($this.ak_1.pg_1.equals(Phase_DARK_getInstance())) {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = flatten(read.ff_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0.g();
      while (_iterator__ex2g4s_0.h()) {
        var element_0 = _iterator__ex2g4s_0.i();
        if (element_0.gf_1 <= $this.ak_1.ah()) {
          destination.e(element_0);
        }
      }
      var rings = destination;
      if (rings.j() > $this.nk_1) {
        // Inline function 'kotlin.collections.sortedBy' call
        // Inline function 'kotlin.comparisons.compareBy' call
        var tmp = App$listen$lambda;
        var tmp$ret$6 = new sam$kotlin_Comparator$0_3(tmp);
        var tmp$ret$5 = sortedWith(rings, tmp$ret$6);
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_1 = drop(tmp$ret$5, $this.nk_1).g();
        while (_iterator__ex2g4s_1.h()) {
          var element_1 = _iterator__ex2g4s_1.i();
          $this.vj_1.jl(element_1.hf_1.lc_1 / 6.5 - 1, true);
        }
        $this.nk_1 = rings.j();
      }
    }
  }
  function score($this, dt) {
    var tmp = $this;
    // Inline function 'kotlin.collections.mapIndexed' call
    var this_0 = $this.ok_1;
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var index = 0;
    var _iterator__ex2g4s = this_0.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var tmp0_safe_receiver = getOrNull_0($this.ak_1.ng_1, i);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.tf();
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver;
      var total = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
      var wait = $this.ak_1.pg_1.equals(Phase_REVEAL_getInstance()) && $this.ak_1.qg_1 < 0.6;
      var tmp_0;
      if (wait) {
        tmp_0 = item;
      } else {
        var tmp_1 = total - item;
        // Inline function 'kotlin.math.min' call
        var b = dt * 7;
        tmp_0 = item + tmp_1 * Math.min(1.0, b);
      }
      var tmp$ret$2 = tmp_0;
      destination.e(tmp$ret$2);
    }
    tmp.ok_1 = destination;
    byId('score').textContent = grouped(numberToInt($this.ok_1.n(0) + 0.5));
    byId('score-a').textContent = grouped(numberToInt($this.ok_1.n(0) + 0.5));
    byId('score-b').textContent = grouped(numberToInt($this.ok_1.n(1) + 0.5));
    byId('nerve').style.setProperty('--left', '' + ($this.ak_1.pg_1.equals(Phase_DARK_getInstance()) ? $this.ak_1.bh() : 0.0));
  }
  function views($this) {
    var ids = $this.zj_1.equals(Screen_PLAY_getInstance()) && $this.ak_1.ng_1.j() === 2 ? listOf_0(['slot-a', 'slot-b']) : listOf('slot');
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(ids, 10));
    var index = 0;
    var _iterator__ex2g4s = ids.g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      var r = byId(item).getBoundingClientRect();
      var tmp0 = r.width;
      // Inline function 'kotlin.math.min' call
      var b = r.height;
      var side = Math.min(tmp0, b) * 0.94;
      var tmp$ret$2 = new View(r.left + (r.width - side) / 2, r.top + (r.height - side) / 2, side, i === 1);
      destination.e(tmp$ret$2);
    }
    return destination;
  }
  function draw_0($this, dt) {
    // Inline function 'kotlin.math.min' call
    var b = window.devicePixelRatio;
    var ratio = Math.min(2.0, b);
    var w = numberToInt(window.innerWidth * ratio);
    var h = numberToInt(window.innerHeight * ratio);
    if (!($this.sj_1.width === w) || !($this.sj_1.height === h)) {
      $this.sj_1.width = w;
      $this.sj_1.height = h;
    }
    $this.tj_1.setTransform(ratio, 0.0, 0.0, ratio, 0.0, 0.0);
    $this.tj_1.clearRect(0.0, 0.0, window.innerWidth, window.innerHeight);
    if ($this.zj_1.equals(Screen_RESULT_getInstance()) || $this.zj_1.equals(Screen_DUEL_RESULT_getInstance()))
      return Unit_instance;
    var goal = $this.ak_1.pg_1.equals(Phase_DARK_getInstance()) ? 0.0 : 1.0;
    $this.dk_1 = $this.dk_1 + coerceIn(goal - $this.dk_1, -dt / 0.3, dt / 0.4);
    document.body.style.setProperty('--light', '' + $this.dk_1);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = views($this).g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var seat = checkIndexOverflow(_unary__edvuaz);
      $this.uj_1.pl(item, $this.ak_1, seat, $this.dk_1, $this.ek_1, $this.ik_1[seat], calm($this));
    }
  }
  function input($this) {
    $this.sj_1.addEventListener('pointerdown', App$input$lambda($this));
    $this.sj_1.addEventListener('pointermove', App$input$lambda_0($this));
    var up = App$input$lambda_1($this);
    $this.sj_1.addEventListener('pointerup', up);
    $this.sj_1.addEventListener('pointercancel', up);
    var tmp = document;
    tmp.addEventListener('pointerdown', App$input$lambda_2($this));
    var tmp_0 = document;
    tmp_0.addEventListener('contextmenu', App$input$lambda_3);
    var tmp_1 = document;
    tmp_1.addEventListener('keydown', App$keyDown$ref($this));
    var tmp_2 = document;
    tmp_2.addEventListener('keyup', App$input$lambda_4($this));
    var tmp_3 = window;
    tmp_3.addEventListener('blur', App$input$lambda_5($this));
    var tmp_4 = window;
    tmp_4.addEventListener('hashchange', App$input$lambda_6($this));
  }
  function keyDown($this, e) {
    $this.gk_1 = 0.0;
    if ($this.xj_1.nj_1) {
      if (e.key === 'Escape') {
        $this.xj_1.qj();
      }
      return Unit_instance;
    }
    switch ($this.zj_1.r1_1) {
      case 1:
        if (e.key === 'Escape')
          return attract($this);
        var tmp0 = $this.kk_1;
        // Inline function 'kotlin.collections.plusAssign' call

        var element = e.code;
        tmp0.e(element);
        var seat = $this.ak_1.ng_1.j() === 2 && e.code === 'Space' ? 1 : 0;
        if (!e.repeat && setOf_0(['Space', 'Enter']).i1(e.code)) {
          commit($this, seat);
        }

        if (startsWith(e.code, 'Arrow') || e.code === 'Space') {
          e.preventDefault();
        }

        break;
      case 2:
        if (!$this.yj_1.ql(e.key))
          return Unit_instance;
        break;
      case 0:
        if (e.key === 'h' || e.key === 'H') {
          e.preventDefault();
          $this.xj_1.pj();
        }

        break;
      default:
        break;
    }
  }
  function commit($this, seat) {
    var tmp0_elvis_lhs = $this.ik_1[seat];
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new Vec(6.5, 6.5);
      $this.ik_1[seat] = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var at = tmp;
    if (!($this.ak_1.dh(seat, at) === -1)) {
      $this.vj_1.rl();
    }
  }
  function moveCursors($this, dt) {
    var inductionVariable = 0;
    var last = $this.ak_1.ng_1.j() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var seat = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var dx = 0.0;
        var dy = 0.0;
        var keys = seat === 0 ? Companion_getInstance_21().ul_1 : Companion_getInstance_21().vl_1;
        if ($this.kk_1.i1(keys.n(0)))
          dx = dx - 1;
        if ($this.kk_1.i1(keys.n(1)))
          dx = dx + 1;
        if ($this.kk_1.i1(keys.n(2)))
          dy = dy - 1;
        if ($this.kk_1.i1(keys.n(3)))
          dy = dy + 1;
        var tmp0_safe_receiver = getOrNull_0(filterNotNull(navigator.getGamepads()), seat);
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'kotlin.math.abs' call
          var x = tmp0_safe_receiver.axes[0];
          if (Math.abs(x) > 0.2)
            dx = dx + tmp0_safe_receiver.axes[0];
          // Inline function 'kotlin.math.abs' call
          var x_0 = tmp0_safe_receiver.axes[1];
          if (Math.abs(x_0) > 0.2)
            dy = dy + tmp0_safe_receiver.axes[1];
        }
        if (dx === 0.0 && dy === 0.0)
          continue $l$loop;
        var tmp1_elvis_lhs = $this.ik_1[seat];
        var c = tmp1_elvis_lhs == null ? new Vec(6.5, 6.5) : tmp1_elvis_lhs;
        var flip = seat === 1 ? -1 : 1;
        var pace = 9.0 * dt;
        $this.ik_1[seat] = new Vec(coerceIn(c.lc_1 + dx * pace * flip, 0.0, 13.0), coerceIn(c.mc_1 + dy * pace, 0.0, 13.0));
      }
       while (inductionVariable <= last);
  }
  function gamepadButtons($this) {
    var pads = filterNotNull(navigator.getGamepads());
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var list = ArrayList_init_$Create$_0(2);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 2)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_safe_receiver = getOrNull_0(pads, index);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.buttons;
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : firstOrNull(tmp1_safe_receiver);
        var tmp$ret$4 = (tmp2_safe_receiver == null ? null : tmp2_safe_receiver.pressed) === true;
        list.e(tmp$ret$4);
      }
       while (inductionVariable < 2);
    var down = list;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 1)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (down.n(i) && !$this.lk_1.n(i)) {
          $this.gk_1 = 0.0;
          if ($this.zj_1.equals(Screen_PLAY_getInstance())) {
            if (i < $this.ak_1.ng_1.j()) {
              commit($this, i);
            }
          } else {
            var tmp0_safe_receiver_0 = document.activeElement;
            var tmp;
            if (tmp0_safe_receiver_0 == null) {
              tmp = null;
            } else {
              // Inline function 'kotlin.takeIf' call
              var tmp_0;
              if (tmp0_safe_receiver_0.tagName === 'BUTTON') {
                tmp_0 = tmp0_safe_receiver_0;
              } else {
                tmp_0 = null;
              }
              tmp = tmp_0;
            }
            var tmp1_safe_receiver_0 = tmp;
            if (tmp1_safe_receiver_0 == null)
              null;
            else {
              tmp1_safe_receiver_0.click();
            }
          }
        }
      }
       while (inductionVariable_0 <= 1);
    $this.lk_1 = down;
  }
  function Companion_21() {
    Companion_instance_21 = this;
    this.sl_1 = 40.0;
    this.tl_1 = 9.0;
    this.ul_1 = listOf_0(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']);
    this.vl_1 = listOf_0(['KeyA', 'KeyD', 'KeyW', 'KeyS']);
  }
  var Companion_instance_21;
  function Companion_getInstance_21() {
    if (Companion_instance_21 == null)
      new Companion_21();
    return Companion_instance_21;
  }
  function sam$kotlin_Comparator$0_3(function_0) {
    this.wl_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).r7 = function (a, b) {
    return this.wl_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).a2 = function () {
    return this.wl_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function App$settingsChanged$ref(p0) {
    return constructCallableReference(function () {
      var tmp0 = p0;
      settingsChanged(tmp0);
      return Unit_instance;
    }, 0, 0, 2, 'settingsChanged', [p0]);
  }
  function App$start$lambda(this$0) {
    return function () {
      begin(this$0, 1);
      return Unit_instance;
    };
  }
  function App$attract$ref(p0) {
    return constructCallableReference(function () {
      var tmp0 = p0;
      attract(tmp0);
      return Unit_instance;
    }, 0, 0, 3, 'attract', [p0]);
  }
  function App$start$lambda_0(this$0) {
    return function (it) {
      begin(this$0, 1);
      return Unit_instance;
    };
  }
  function App$start$lambda_1(this$0) {
    return function (it) {
      begin(this$0, 2);
      return Unit_instance;
    };
  }
  function App$start$lambda_2(this$0) {
    return function (it) {
      begin(this$0, 2);
      return Unit_instance;
    };
  }
  function App$start$lambda_3(this$0) {
    return function (it) {
      attract(this$0);
      return Unit_instance;
    };
  }
  function App$frame$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      frame(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 4, 'frame', [p0]);
  }
  function App$newDemo$lambda(it) {
    return Unit_instance;
  }
  function App$phaseChanged$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      phaseChanged(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 5, 'phaseChanged', [p0]);
  }
  function App$listen$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.gf_1;
    var tmp$ret$2 = b.gf_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function App$input$lambda(this$0) {
    return function (e) {
      this$0.gk_1 = 0.0;
      var tmp;
      if (!this$0.zj_1.equals(Screen_PLAY_getInstance())) {
        return Unit_instance;
      }
      var views_0 = views(this$0);
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s = views_0.g();
        while (_iterator__ex2g4s.h()) {
          var item = _iterator__ex2g4s.i();
          if (item.bm(e.clientX, e.clientY, item.zl_1 * 0.06)) {
            tmp$ret$0 = index;
            break $l$block;
          }
          index = index + 1 | 0;
        }
        tmp$ret$0 = -1;
      }
      var seat = tmp$ret$0;
      var tmp_0;
      if (seat < 0) {
        return Unit_instance;
      }
      this$0.ik_1[seat] = null;
      var held = this$0.ak_1.dh(seat, views_0.n(seat).cm(e.clientX, e.clientY, this$0.ak_1.sg().df_1));
      var tmp_1;
      if (!(held === -1)) {
        var tmp0 = this$0.jk_1;
        var tmp2 = e.pointerId;
        // Inline function 'kotlin.collections.set' call
        var value = to(seat, held);
        tmp0.h3(tmp2, value);
        this$0.sj_1.setPointerCapture(e.pointerId);
        this$0.vj_1.rl();
        tmp_1 = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function App$input$lambda_0(this$0) {
    return function (e) {
      var tmp0_elvis_lhs = this$0.jk_1.o1(e.pointerId);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var _destruct__k2r9zo = tmp;
      var seat = _destruct__k2r9zo.vb();
      var held = _destruct__k2r9zo.wb();
      this$0.ak_1.gh(seat, held, views(this$0).n(seat).cm(e.clientX, e.clientY, this$0.ak_1.sg().df_1));
      return Unit_instance;
    };
  }
  function App$input$lambda_1(this$0) {
    return function (e) {
      this$0.jk_1.i3(e.pointerId);
      return Unit_instance;
    };
  }
  function App$input$lambda_2(this$0) {
    return function (it) {
      this$0.gk_1 = 0.0;
      return Unit_instance;
    };
  }
  function App$input$lambda_3(it) {
    it.preventDefault();
    return Unit_instance;
  }
  function App$keyDown$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      keyDown(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 6, 'keyDown', [p0]);
  }
  function App$input$lambda_4(this$0) {
    return function (it) {
      var tmp0 = this$0.kk_1;
      // Inline function 'kotlin.collections.minusAssign' call
      var element = it.code;
      tmp0.f2(element);
      return Unit_instance;
    };
  }
  function App$input$lambda_5(this$0) {
    return function (it) {
      this$0.kk_1.i2();
      return Unit_instance;
    };
  }
  function App$input$lambda_6(this$0) {
    return function (it) {
      this$0.ck_1 = Companion_instance_16.pd(window.location.hash);
      var tmp;
      if (this$0.zj_1.equals(Screen_ATTRACT_getInstance())) {
        paintAttract(this$0);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function App() {
    Companion_getInstance_21();
    this.sj_1 = byId('stage');
    this.tj_1 = this.sj_1.getContext('2d');
    this.uj_1 = new Stage(this.tj_1);
    this.vj_1 = new Sound();
    this.wj_1 = new Booth();
    var tmp = this;
    tmp.xj_1 = new HostPanel(this.wj_1, App$settingsChanged$ref(this));
    this.yj_1 = new ResultScreen(this.wj_1);
    this.zj_1 = Screen_ATTRACT_getInstance();
    this.ak_1 = new Match(Default_getInstance().g8());
    this.bk_1 = new Demo(this.ak_1);
    this.ck_1 = Companion_instance_16.pd(window.location.hash);
    this.dk_1 = 1.0;
    this.ek_1 = 0.0;
    this.fk_1 = 0.0;
    this.gk_1 = 0.0;
    this.hk_1 = null;
    var tmp_0 = this;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_0.ik_1 = [null, null];
    var tmp_1 = this;
    // Inline function 'kotlin.collections.mutableMapOf' call
    tmp_1.jk_1 = LinkedHashMap_init_$Create$();
    var tmp_2 = this;
    // Inline function 'kotlin.collections.mutableSetOf' call
    tmp_2.kk_1 = LinkedHashSet_init_$Create$();
    this.lk_1 = listOf_0([false, false]);
    this.mk_1 = 0;
    this.nk_1 = 0;
    this.ok_1 = listOf_0([0.0, 0.0]);
  }
  protoOf(App).pk = function () {
    this.wj_1.kj();
    this.xj_1.rj();
    var tmp = App$start$lambda(this);
    this.yj_1.dm(tmp, App$attract$ref(this));
    var tmp_0 = byId('play');
    tmp_0.addEventListener('click', App$start$lambda_0(this));
    var tmp_1 = byId('duel');
    tmp_1.addEventListener('click', App$start$lambda_1(this));
    var tmp_2 = byId('rematch');
    tmp_2.addEventListener('click', App$start$lambda_2(this));
    var tmp_3 = byId('duel-done');
    tmp_3.addEventListener('click', App$start$lambda_3(this));
    input(this);
    settingsChanged(this);
    attract(this);
    var tmp_4 = window;
    tmp_4.requestAnimationFrame(App$frame$ref(this));
  };
  function Demo(match) {
    this.fl_1 = match;
    this.gl_1 = new Rng(this.fl_1.lg_1 ^ 24301);
  }
  protoOf(Demo).hl = function () {
    if (!this.fl_1.pg_1.equals(Phase_DARK_getInstance()))
      return Unit_instance;
    var calls = this.fl_1.ng_1.n(0).jg_1;
    var due = 0.75 - calls.j() * 0.17;
    if (calls.j() < this.fl_1.sg().cf_1.nf_1 && this.fl_1.bh() < due) {
      var answer = this.fl_1.sg().ei().n(calls.j());
      this.fl_1.dh(0, answer.nc(new Vec(this.gl_1.yf() * 0.55, this.gl_1.yf() * 0.55)));
    }
  };
  function distance($this, read) {
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = read.hg_1;
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.g();
    while (_iterator__ex2g4s.h()) {
      var element = _iterator__ex2g4s.i();
      var tmp0_safe_receiver = element.li_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.e(tmp0_safe_receiver);
      }
    }
    var misses = destination;
    var tmp;
    if (misses.o()) {
      tmp = 'No call';
    } else {
      if (misses.j() < read.hg_1.j()) {
        tmp = '' + (read.hg_1.j() - misses.j() | 0) + ' not called';
      } else {
        var tmp0_0 = read.hg_1;
        var tmp$ret$7;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp_0;
          if (isInterface(tmp0_0, Collection)) {
            tmp_0 = tmp0_0.o();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$7 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s_0 = tmp0_0.g();
          while (_iterator__ex2g4s_0.h()) {
            var element_0 = _iterator__ex2g4s_0.i();
            if (!element_0.ni()) {
              tmp$ret$7 = false;
              break $l$block_0;
            }
          }
          tmp$ret$7 = true;
        }
        if (tmp$ret$7) {
          tmp = 'Dead on';
        } else {
          tmp = oneDecimal(average(misses)) + ' steps off';
        }
      }
    }
    return tmp;
  }
  function rank($this, total) {
    var place = $this.al_1.cj_1.he(total, today());
    var beats = $this.al_1.cj_1.ie(total, today());
    return place <= 8 ? 'Number ' + place + ' today' : !(beats == null) ? 'Better than ' + beats + '% of players today' : 'Number ' + place + ' today';
  }
  function turn($this, i, by) {
    $this.bl_1[i] = Char__plus_impl_qi7pgj(_Char___init__impl__6a9atx(65), ((Char__minus_impl_a2frrh($this.bl_1[i], _Char___init__impl__6a9atx(65)) + by | 0) + 26 | 0) % 26 | 0);
    paintName($this);
  }
  function name($this) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = concatToString($this.bl_1);
    var tmp;
    if (Names_getInstance().be(this_0)) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp0_elvis_lhs = tmp;
    return tmp0_elvis_lhs == null ? 'AAA' : tmp0_elvis_lhs;
  }
  function paintName($this) {
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var indexedObject = $this.bl_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var item = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      byId('letter-' + _unary__edvuaz).textContent = toString(item);
    }
    var tmp0_elvis_lhs = $this.cl_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var entry = tmp;
    // Inline function 'kotlin.text.ifBlank' call
    var this_0 = $this.al_1.yi_1;
    var tmp_0;
    if (isBlank(this_0)) {
      tmp_0 = window.location.protocol === 'file:' ? '' : substringBefore(window.location.href, _Char___init__impl__6a9atx(35));
    } else {
      tmp_0 = this_0;
    }
    var base = tmp_0;
    var tmp_1 = byId('take-home');
    // Inline function 'kotlin.text.isEmpty' call
    tmp_1.hidden = charSequenceLength(base) === 0;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(base) === 0)
      return Unit_instance;
    var url = substringBefore(base, _Char___init__impl__6a9atx(35)) + '#' + (new Challenge(entry.wd_1, entry.ud_1, name($this))).yd();
    var tmp_2;
    try {
      tmp_2 = Companion_getInstance_18().bi(url);
    } catch ($p) {
      var tmp_3;
      if ($p instanceof IllegalArgumentException) {
        var _unused_var__etf5q3 = $p;
        byId('take-home').hidden = true;
        return Unit_instance;
      } else {
        throw $p;
      }
    }
    var drawn = tmp_2;
    var box = byId('qr');
    var scale = 8;
    var quiet = 4;
    box.width = imul(drawn.xh_1 + imul(quiet, 2) | 0, scale);
    box.height = box.width;
    box.setAttribute('data-url', url);
    var q = box.getContext('2d');
    q.fillStyle = '#fdf9f0';
    q.fillRect(0.0, 0.0, box.width, box.height);
    q.fillStyle = '#17131f';
    var inductionVariable_0 = 0;
    var last_0 = drawn.xh_1;
    if (inductionVariable_0 < last_0)
      do {
        var r = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        var last_1 = drawn.xh_1;
        if (inductionVariable_1 < last_1)
          do {
            var c = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (drawn.zh(c, r)) {
              q.fillRect((c + quiet | 0) * scale, (r + quiet | 0) * scale, scale, scale);
            }
          }
           while (inductionVariable_1 < last_1);
      }
       while (inductionVariable_0 < last_0);
  }
  function ResultScreen$wire$lambda(this$0, $i) {
    return function (it) {
      turn(this$0, $i, 1);
      return Unit_instance;
    };
  }
  function ResultScreen$wire$lambda_0(this$0, $i) {
    return function (it) {
      turn(this$0, $i, -1);
      return Unit_instance;
    };
  }
  function ResultScreen$wire$lambda_1(this$0, $again) {
    return function (it) {
      this$0.il();
      $again();
      return Unit_instance;
    };
  }
  function ResultScreen$wire$lambda_2(this$0, $done) {
    return function (it) {
      this$0.il();
      $done();
      return Unit_instance;
    };
  }
  function ResultScreen(booth) {
    this.al_1 = booth;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = charArray(3);
    while (tmp_0 < 3) {
      tmp_1[tmp_0] = _Char___init__impl__6a9atx(65);
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.bl_1 = tmp_1;
    this.cl_1 = null;
    this.dl_1 = 0;
  }
  protoOf(ResultScreen).dm = function (again, done) {
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = byId('up-' + i);
        tmp.addEventListener('click', ResultScreen$wire$lambda(this, i));
        var tmp_0 = byId('down-' + i);
        tmp_0.addEventListener('click', ResultScreen$wire$lambda_0(this, i));
      }
       while (inductionVariable < 3);
    var tmp_1 = byId('again');
    tmp_1.addEventListener('click', ResultScreen$wire$lambda_1(this, again));
    var tmp_2 = byId('done');
    tmp_2.addEventListener('click', ResultScreen$wire$lambda_2(this, done));
  };
  protoOf(ResultScreen).el = function (match, goal, won, challenge) {
    var total = match.ng_1.n(0).tf();
    this.cl_1 = new Entry_0('AAA', total, now(), match.lg_1, won);
    fill_0(this.bl_1, _Char___init__impl__6a9atx(65));
    this.dl_1 = 0;
    byId('total').textContent = grouped(total);
    byId('rank').textContent = rank(this, total);
    byId('result-title').textContent = won ? 'You win a prize' : !(challenge == null) && total > challenge.re_1 ? 'You beat ' + challenge.se_1 : !(challenge == null) ? challenge.se_1 + ' still leads' : total >= Score_getInstance().pe_1 * 0.72 ? 'You make the calls' : total >= Score_getInstance().pe_1 * 0.5 ? 'Sharp read' : total >= Score_getInstance().pe_1 * 0.3 ? 'You kept up' : 'They got away';
    byId('result-note').textContent = won ? 'Show this screen to the host.' : !(goal == null) ? grouped(coerceAtLeast_0(goal - total | 0, 1)) + " short of today's prize." : !(challenge == null) ? 'They scored ' + grouped(challenge.re_1) + ' on the same five reads.' : 'Out of a possible ' + grouped(Score_getInstance().pe_1) + '.';
    document.body.classList.toggle('won', won);
    var list = byId('reads');
    list.replaceChildren();
    var _iterator__ex2g4s = match.ng_1.n(0).kg_1.g();
    while (_iterator__ex2g4s.h()) {
      var r = _iterator__ex2g4s.i();
      var row = document.createElement('li');
      row.append(span('name', r.gg_1.lf_1));
      var bar = span('bar', '');
      var tmp = bar.style;
      // Inline function 'kotlin.math.min' call
      var b = r.ig() / (1250.0 * r.gg_1.sf_1);
      var tmp$ret$0 = Math.min(1.0, b);
      tmp.setProperty('--fill', '' + tmp$ret$0);
      row.append(bar);
      row.append(span('miss', distance(this, r)));
      row.append(span('points', grouped(r.ig())));
      list.append(row);
    }
    paintName(this);
    byId('again').focus();
  };
  protoOf(ResultScreen).ql = function (key) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = key.toUpperCase();
    var tmp0_safe_receiver = singleOrNull(tmp$ret$0);
    var tmp;
    var tmp_0 = tmp0_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      var tmp_1 = tmp0_safe_receiver;
      // Inline function 'kotlin.takeIf' call
      var this_0 = tmp_1 == null ? null : new Char(tmp_1);
      var tmp_2;
      var it = this_0.w_1;
      if (_Char___init__impl__6a9atx(65) <= it ? it <= _Char___init__impl__6a9atx(90) : false) {
        tmp_2 = this_0;
      } else {
        tmp_2 = null;
      }
      var tmp_3 = tmp_2;
      tmp = tmp_3 == null ? null : tmp_3.w_1;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_4;
    var tmp_5 = tmp1_elvis_lhs;
    if ((tmp_5 == null ? null : new Char(tmp_5)) == null) {
      return false;
    } else {
      tmp_4 = tmp1_elvis_lhs;
    }
    var c = tmp_4;
    this.bl_1[this.dl_1 % 3 | 0] = c;
    this.dl_1 = this.dl_1 + 1 | 0;
    paintName(this);
    return true;
  };
  protoOf(ResultScreen).il = function () {
    var tmp0_safe_receiver = this.cl_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this.al_1.hj(tmp0_safe_receiver.ae(name(this)));
    }
    this.cl_1 = null;
    document.body.classList.toggle('won', false);
  };
  function span(kind, text) {
    // Inline function 'kotlin.also' call
    var this_0 = document.createElement('span');
    this_0.className = kind;
    this_0.textContent = text;
    return this_0;
  }
  function board(list, entries) {
    list.replaceChildren();
    var _iterator__ex2g4s = entries.g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var name = _destruct__k2r9zo.vb();
      var score = _destruct__k2r9zo.wb();
      var row = document.createElement('li');
      row.append(span('name', name));
      row.append(span('points', grouped(score)));
      list.append(row);
    }
  }
  function grouped(n) {
    // Inline function 'kotlin.text.reversed' call
    var this_0 = n.toString();
    var tmp$ret$0 = toString_1(reversed(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    // Inline function 'kotlin.text.reversed' call
    var this_1 = joinToString_0(chunked_0(tmp$ret$0, 3), ',');
    return toString_1(reversed(isCharSequence(this_1) ? this_1 : THROW_CCE()));
  }
  function Screen_ATTRACT_getInstance() {
    Screen_initEntries();
    return Screen_ATTRACT_instance;
  }
  function Screen_PLAY_getInstance() {
    Screen_initEntries();
    return Screen_PLAY_instance;
  }
  function Screen_RESULT_getInstance() {
    Screen_initEntries();
    return Screen_RESULT_instance;
  }
  function Screen_DUEL_RESULT_getInstance() {
    Screen_initEntries();
    return Screen_DUEL_RESULT_instance;
  }
  function mainWrapper() {
    main();
  }
  function chain($this, pan, volume, at, length) {
    var tmp0_elvis_lhs = $this.qk_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    var gain = c.createGain();
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    var panner = c.createStereoPanner();
    panner.pan.value = coerceIn(pan, -1.0, 1.0);
    var tmp_0 = gain.connect(panner);
    var tmp1_elvis_lhs = $this.rk_1;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    tmp_0.connect(tmp_1);
    return gain;
  }
  function tone($this, type, from, to, volume, length, pan, wait) {
    wait = wait === VOID ? 0.0 : wait;
    var tmp0_elvis_lhs = $this.qk_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    var at = c.currentTime + wait;
    var tmp1_elvis_lhs = chain($this, pan, volume, at, length);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var gain = tmp_0;
    var o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(to, at + length);
    o.connect(gain);
    o.start(at);
    o.stop(at + length);
  }
  function noise($this, cutoff, volume, length, pan) {
    var tmp0_elvis_lhs = $this.qk_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    var at = c.currentTime;
    var tmp1_elvis_lhs = chain($this, pan, volume, at, length);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var gain = tmp_0;
    var source = c.createBufferSource();
    var tmp2_elvis_lhs = $this.sk_1;
    var tmp_1;
    if (tmp2_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_1 = tmp2_elvis_lhs;
    }
    source.buffer = tmp_1;
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    source.connect(filter).connect(gain);
    source.start(at);
  }
  function Companion_22() {
    this.em_1 = 0.5;
  }
  var Companion_instance_22;
  function Companion_getInstance_22() {
    return Companion_instance_22;
  }
  function Sound() {
    this.qk_1 = null;
    this.rk_1 = null;
    this.sk_1 = null;
    this.tk_1 = true;
  }
  protoOf(Sound).uk = function (value) {
    this.tk_1 = value;
    var tmp0_safe_receiver = this.rk_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.gain;
    if (tmp1_safe_receiver == null)
      null;
    else {
      tmp1_safe_receiver.value = value ? 0.5 : 0.0;
    }
  };
  protoOf(Sound).vk = function () {
    var tmp0_elvis_lhs = this.qk_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new AudioContext();
      this.qk_1 = this_0;
      var tmp_0 = this;
      // Inline function 'kotlin.also' call
      var this_1 = this_0.createGain();
      this_1.gain.value = this.tk_1 ? 0.5 : 0.0;
      this_1.connect(this_0.destination);
      tmp_0.rk_1 = this_1;
      var tmp_1 = this;
      // Inline function 'kotlin.also' call
      var this_2 = this_0.createBuffer(1, numberToInt(this_0.sampleRate) / 2 | 0, this_0.sampleRate);
      var data = this_2.getChannelData(0);
      var inductionVariable = 0;
      var last = data.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          data[i] = Default_getInstance().ha() * 2 - 1;
        }
         while (inductionVariable <= last);
      tmp_1.sk_1 = this_2;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var c = tmp;
    if (!(c.state === 'running')) {
      c.resume();
    }
  };
  protoOf(Sound).jl = function (pan, loud) {
    noise(this, loud ? 420.0 : 900.0, loud ? 0.9 : 0.22, loud ? 0.16 : 0.05, pan);
    if (loud) {
      tone(this, 'sine', 95.0, 60.0, 0.5, 0.14, pan);
    }
  };
  protoOf(Sound).wk = function () {
    noise(this, 300.0, 0.8, 0.22, 0.0);
    tone(this, 'sine', 120.0, 38.0, 0.9, 0.5, 0.0);
  };
  protoOf(Sound).xk = function () {
    noise(this, 1600.0, 0.25, 0.09, 0.0);
    tone(this, 'triangle', 220.0, 330.0, 0.25, 0.25, 0.0);
  };
  protoOf(Sound).rl = function () {
    return tone(this, 'triangle', 620.0, 480.0, 0.35, 0.09, 0.0);
  };
  protoOf(Sound).yk = function (quality) {
    var notes = listOf_0([262.0, 330.0, 392.0, 523.0, 659.0]);
    var count = 1 + numberToInt(quality * 4) | 0;
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        tone(this, 'triangle', notes.n(i), notes.n(i), 0.3, 0.28, 0.0, 0.55 + i * 0.075);
      }
       while (inductionVariable < count);
  };
  protoOf(Sound).zk = function () {
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = listOf_0([392.0, 523.0, 659.0, 784.0, 1047.0]).g();
    while (_iterator__ex2g4s.h()) {
      var item = _iterator__ex2g4s.i();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var i = checkIndexOverflow(_unary__edvuaz);
      tone(this, 'triangle', item, item, 0.35, 0.5, 0.0, i * 0.11);
    }
    return Unit_instance;
  };
  function get_FLOOR() {
    _init_properties_Stage_kt__8urlv8();
    return FLOOR;
  }
  var FLOOR;
  function get_FLOOR_EDGE() {
    _init_properties_Stage_kt__8urlv8();
    return FLOOR_EDGE;
  }
  var FLOOR_EDGE;
  function get_SLAB() {
    _init_properties_Stage_kt__8urlv8();
    return SLAB;
  }
  var SLAB;
  function get_TOP() {
    _init_properties_Stage_kt__8urlv8();
    return TOP;
  }
  var TOP;
  function get_SIDE_LIT() {
    _init_properties_Stage_kt__8urlv8();
    return SIDE_LIT;
  }
  var SIDE_LIT;
  function get_SIDE_SHADE() {
    _init_properties_Stage_kt__8urlv8();
    return SIDE_SHADE;
  }
  var SIDE_SHADE;
  function get_DOTS() {
    _init_properties_Stage_kt__8urlv8();
    return DOTS;
  }
  var DOTS;
  function get_RECESS() {
    _init_properties_Stage_kt__8urlv8();
    return RECESS;
  }
  var RECESS;
  function get_LEAF_SHADE() {
    _init_properties_Stage_kt__8urlv8();
    return LEAF_SHADE;
  }
  var LEAF_SHADE;
  function get_LEAF() {
    _init_properties_Stage_kt__8urlv8();
    return LEAF;
  }
  var LEAF;
  function get_LEAF_TOP() {
    _init_properties_Stage_kt__8urlv8();
    return LEAF_TOP;
  }
  var LEAF_TOP;
  function get_WATER() {
    _init_properties_Stage_kt__8urlv8();
    return WATER;
  }
  var WATER;
  function get_WATER_TOP() {
    _init_properties_Stage_kt__8urlv8();
    return WATER_TOP;
  }
  var WATER_TOP;
  function get_GLASS() {
    _init_properties_Stage_kt__8urlv8();
    return GLASS;
  }
  var GLASS;
  function get_LAMP() {
    _init_properties_Stage_kt__8urlv8();
    return LAMP;
  }
  var LAMP;
  function get_SEAT_COLOURS() {
    _init_properties_Stage_kt__8urlv8();
    return SEAT_COLOURS;
  }
  var SEAT_COLOURS;
  function at$mix($light, a, b) {
    return numberToInt(a + (b - a | 0) * $light);
  }
  function Tone(dark, lit) {
    this.fm_1 = dark;
    this.gm_1 = lit;
  }
  protoOf(Tone).wf = function (light) {
    return 'rgb(' + at$mix(light, this.fm_1.cc_1, this.gm_1.cc_1) + ',' + at$mix(light, this.fm_1.dc_1, this.gm_1.dc_1) + ',' + at$mix(light, this.fm_1.ec_1, this.gm_1.ec_1) + ')';
  };
  function View(left, top, side, mirror) {
    mirror = mirror === VOID ? false : mirror;
    this.xl_1 = left;
    this.yl_1 = top;
    this.zl_1 = side;
    this.am_1 = mirror;
  }
  protoOf(View).cm = function (x, y, arena) {
    var unit = this.zl_1 / arena.dd_1;
    var ax = (x - this.xl_1) / unit;
    return new Vec(this.am_1 ? arena.dd_1 - ax : ax, (y - this.yl_1) / unit);
  };
  protoOf(View).bm = function (x, y, slack) {
    return x > this.xl_1 - slack && y > this.yl_1 - slack && x < this.xl_1 + this.zl_1 + slack && y < this.yl_1 + this.zl_1 + slack;
  };
  function _get_view__dfbfwm($this) {
    var tmp = $this.ll_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('view');
    }
  }
  function px($this, x, y, z) {
    z = z === VOID ? 0.0 : z;
    var k = 15.0 / (15.0 - z);
    var wx = $this.ol_1.lc_1 + (x - $this.ol_1.lc_1) * k;
    var wy = $this.ol_1.mc_1 + (y - $this.ol_1.mc_1) * k;
    return new Pair(_get_view__dfbfwm($this).xl_1 + (_get_view__dfbfwm($this).am_1 ? $this.nl_1 * 2 - wx : wx) * $this.ml_1, _get_view__dfbfwm($this).yl_1 + wy * $this.ml_1);
  }
  function polygon($this, points) {
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    var last = points.length;
    while (inductionVariable < last) {
      var item = points[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var x = item.vb();
      var y = item.wb();
      if (_unary__edvuaz === 0) {
        $this.kl_1.moveTo(x, y);
      } else {
        $this.kl_1.lineTo(x, y);
      }
    }
    $this.kl_1.closePath();
  }
  function ground($this, arena, light) {
    var pad = $this.ml_1 * 0.28;
    var r = $this.ml_1 * 0.35;
    $this.kl_1.fillStyle = get_SLAB().wf(light);
    $this.kl_1.beginPath();
    $this.kl_1.roundRect(_get_view__dfbfwm($this).xl_1 - pad, _get_view__dfbfwm($this).yl_1 - pad + $this.ml_1 * 0.3, _get_view__dfbfwm($this).zl_1 + pad * 2, _get_view__dfbfwm($this).zl_1 + pad * 2, r);
    $this.kl_1.fill();
    var glow = $this.kl_1.createRadialGradient(_get_view__dfbfwm($this).xl_1 + _get_view__dfbfwm($this).zl_1 * 0.38, _get_view__dfbfwm($this).yl_1 + _get_view__dfbfwm($this).zl_1 * 0.3, $this.ml_1, _get_view__dfbfwm($this).xl_1 + _get_view__dfbfwm($this).zl_1 * 0.5, _get_view__dfbfwm($this).yl_1 + _get_view__dfbfwm($this).zl_1 * 0.5, _get_view__dfbfwm($this).zl_1 * 0.8);
    glow.addColorStop(0.0, get_FLOOR().wf(light));
    glow.addColorStop(1.0, get_FLOOR_EDGE().wf(light));
    $this.kl_1.fillStyle = glow;
    $this.kl_1.beginPath();
    $this.kl_1.roundRect(_get_view__dfbfwm($this).xl_1 - pad, _get_view__dfbfwm($this).yl_1 - pad, _get_view__dfbfwm($this).zl_1 + pad * 2, _get_view__dfbfwm($this).zl_1 + pad * 2, r);
    $this.kl_1.fill();
    shadows($this, arena, light);
    $this.kl_1.fillStyle = get_DOTS().wf(light);
    var _iterator__ex2g4s = arena.ed_1.g();
    while (_iterator__ex2g4s.h()) {
      var cell = _iterator__ex2g4s.i();
      var _destruct__k2r9zo = px($this, cell.sc().lc_1, cell.sc().mc_1);
      var x = _destruct__k2r9zo.vb();
      var y = _destruct__k2r9zo.wb();
      $this.kl_1.beginPath();
      $this.kl_1.arc(x, y, $this.ml_1 * (arena.od(cell) ? 0.085 : 0.045), 0.0, 6.283185307179586);
      $this.kl_1.fill();
    }
  }
  function shadows($this, arena, light) {
    if (light < 0.02)
      return Unit_instance;
    $this.kl_1.save();
    $this.kl_1.beginPath();
    $this.kl_1.roundRect(_get_view__dfbfwm($this).xl_1 - $this.ml_1 * 0.28, _get_view__dfbfwm($this).yl_1 - $this.ml_1 * 0.28, _get_view__dfbfwm($this).zl_1 + $this.ml_1 * 0.56, _get_view__dfbfwm($this).zl_1 + $this.ml_1 * 0.56, $this.ml_1 * 0.35);
    $this.kl_1.clip();
    $this.kl_1.globalAlpha = 0.3 * light;
    $this.kl_1.fillStyle = '#4a3040';
    $this.kl_1.beginPath();
    var _iterator__ex2g4s = arena.fd_1.g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var col = _destruct__k2r9zo.vb();
      var row = _destruct__k2r9zo.wb();
      var cols = _destruct__k2r9zo.yc();
      var rows = _destruct__k2r9zo.zc();
      var height = _destruct__k2r9zo.ad();
      var x0 = col + 0.1;
      var y0 = row + 0.1;
      var x1 = (col + cols | 0) - 0.1;
      var y1 = (row + rows | 0) - 0.1;
      var dy = height * 0.34;
      if (_get_view__dfbfwm($this).am_1) {
        var d = height * 0.24;
        polygon($this, [px($this, x1, y0), px($this, x0, y0), px($this, x0 - d, y0 + dy), px($this, x0 - d, y1 + dy), px($this, x1 - d, y1 + dy), px($this, x1, y1)]);
      } else {
        var d_0 = height * 0.24;
        polygon($this, [px($this, x1, y0), px($this, x1 + d_0, y0 + dy), px($this, x1 + d_0, y1 + dy), px($this, x0 + d_0, y1 + dy), px($this, x0, y1), px($this, x0, y0)]);
      }
    }
    $this.kl_1.fill();
    $this.kl_1.restore();
  }
  function blocks($this, arena, light) {
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = arena.fd_1;
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = Stage$blocks$lambda($this);
    var tmp$ret$1 = new sam$kotlin_Comparator$0_4(tmp);
    var far = sortedWith(this_0, tmp$ret$1);
    var _iterator__ex2g4s = far.g();
    while (_iterator__ex2g4s.h()) {
      var b = _iterator__ex2g4s.i();
      block($this, b, light);
      roof($this, arena, b, light);
    }
  }
  function block($this, b, light) {
    var x0 = b.tc_1 + 0.1;
    var y0 = b.uc_1 + 0.1;
    var x1 = (b.tc_1 + b.vc_1 | 0) - 0.1;
    var y1 = (b.uc_1 + b.wc_1 | 0) - 0.1;
    var z = b.xc_1 * 0.5;
    var shadeRight = !_get_view__dfbfwm($this).am_1;
    if ($this.ol_1.mc_1 > y1) {
      block$side($this, light, z, get_SIDE_SHADE(), x0, y1, x1, y1);
    }
    if ($this.ol_1.mc_1 < y0) {
      block$side($this, light, z, get_SIDE_LIT(), x0, y0, x1, y0);
    }
    if ($this.ol_1.lc_1 > x1) {
      block$side($this, light, z, shadeRight ? get_SIDE_SHADE() : get_SIDE_LIT(), x1, y0, x1, y1);
    }
    if ($this.ol_1.lc_1 < x0) {
      block$side($this, light, z, shadeRight ? get_SIDE_LIT() : get_SIDE_SHADE(), x0, y0, x0, y1);
    }
    var _destruct__k2r9zo = px($this, x0, y0, z);
    var ax = _destruct__k2r9zo.vb();
    var ay = _destruct__k2r9zo.wb();
    var _destruct__k2r9zo_0 = px($this, x1, y1, z);
    var bx = _destruct__k2r9zo_0.vb();
    var by = _destruct__k2r9zo_0.wb();
    $this.kl_1.fillStyle = get_TOP().wf(light);
    $this.kl_1.beginPath();
    // Inline function 'kotlin.math.min' call
    var tmp = Math.min(ax, bx);
    // Inline function 'kotlin.math.abs' call
    var x = bx - ax;
    var tmp$ret$1 = Math.abs(x);
    $this.kl_1.roundRect(tmp, ay, tmp$ret$1, by - ay, $this.ml_1 * 0.06);
    $this.kl_1.fill();
  }
  function roof($this, arena, b, light) {
    var z = b.xc_1 * 0.5;
    var x0 = b.tc_1 + 0.1 + 0.26;
    var y0 = b.uc_1 + 0.1 + 0.26;
    var x1 = (b.tc_1 + b.vc_1 | 0) - 0.1 - 0.26;
    var y1 = (b.uc_1 + b.wc_1 | 0) - 0.1 - 0.26;
    roof$slab($this, x0, y0, x1, y1, z, get_RECESS().wf(light));
    var pattern = imul(b.tc_1, 7) + imul(b.uc_1, 3) | 0;
    if (equals(arena, Companion_getInstance_13().jd_1)) {
      var inductionVariable = 0;
      var last = b.wc_1;
      if (inductionVariable < last)
        do {
          var cy = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          var last_0 = b.vc_1;
          if (inductionVariable_0 < last_0)
            $l$loop: do {
              var cx = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if ((((pattern + imul(cx, 5) | 0) + imul(cy, 3) | 0) % 4 | 0) === 0)
                continue $l$loop;
              var x = (b.tc_1 + cx | 0) + 0.5;
              var y = (b.uc_1 + cy | 0) + 0.5;
              roof$disc($this, x + 0.06, y + 0.09, 0.27, z, get_LEAF_SHADE().wf(light));
              roof$disc($this, x, y, 0.26, z + 0.12, get_LEAF().wf(light));
              roof$disc($this, x - 0.06, y - 0.07, 0.13, z + 0.2, get_LEAF_TOP().wf(light));
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable < last);
    } else if (equals(arena, Companion_getInstance_13().kd_1)) {
      var tmp0 = b.vc_1;
      // Inline function 'kotlin.math.min' call
      var b_0 = b.wc_1;
      var r = Math.min(tmp0, b_0) / 2.0 - 0.52;
      var x_0 = b.tc_1 + b.vc_1 / 2.0;
      var y_0 = b.uc_1 + b.wc_1 / 2.0;
      roof$disc($this, x_0 + 0.1, y_0 + 0.14, r + 0.1, z, get_SIDE_SHADE().wf(light));
      roof$disc($this, x_0, y_0, r + 0.1, z + 0.15, get_TOP().wf(light));
      roof$disc($this, x_0, y_0, r, z + 0.15, get_WATER().wf(light));
      roof$disc($this, x_0 - r * 0.25, y_0 - r * 0.3, r * 0.4, z + 0.15, get_WATER_TOP().wf(light));
    } else {
      var wide = b.vc_1 >= b.wc_1;
      var tmp0_0 = b.vc_1;
      // Inline function 'kotlin.math.max' call
      var b_1 = b.wc_1;
      var count = Math.max(tmp0_0, b_1);
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < count)
        $l$loop_0: do {
          var i = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var lamp = ((pattern + i | 0) % 3 | 0) === 0;
          var colour = lamp ? get_LAMP().wf(light) : get_GLASS().wf(light);
          var at = ((wide ? b.tc_1 : b.uc_1) + i | 0) + 0.5;
          if (at - 0.24 < (wide ? x0 : y0) || at + 0.24 > (wide ? x1 : y1))
            continue $l$loop_0;
          if (wide) {
            roof$slab($this, at - 0.24, y0 + 0.2, at + 0.24, y1 - 0.2, z + 0.06, colour);
          } else {
            roof$slab($this, x0 + 0.2, at - 0.24, x1 - 0.2, at + 0.24, z + 0.06, colour);
          }
        }
         while (inductionVariable_1 < count);
    }
  }
  function runner($this, route, time, alpha, clock, waiting) {
    waiting = waiting === VOID ? false : waiting;
    var p = route.wf(time);
    var tmp;
    if (waiting) {
      tmp = 0.0;
    } else {
      // Inline function 'kotlin.math.sin' call
      var x = time * route.vf_1 * 3.141592653589793;
      // Inline function 'kotlin.math.abs' call
      var x_0 = Math.sin(x);
      tmp = Math.abs(x_0);
    }
    var stride = tmp;
    var lift = stride * 0.09;
    $this.kl_1.save();
    $this.kl_1.globalAlpha = alpha;
    var _destruct__k2r9zo = px($this, p.lc_1, p.mc_1);
    var sx = _destruct__k2r9zo.vb();
    var sy = _destruct__k2r9zo.wb();
    $this.kl_1.fillStyle = 'rgba(40,20,30,0.35)';
    $this.kl_1.beginPath();
    $this.kl_1.ellipse(sx + $this.ml_1 * 0.14, sy + $this.ml_1 * 0.18, $this.ml_1 * 0.36, $this.ml_1 * 0.28, 0.5, 0.0, 6.283185307179586);
    $this.kl_1.fill();
    if (waiting) {
      var pulse = clock * 0.9 % 1.0;
      $this.kl_1.globalAlpha = alpha * (1 - pulse) * 0.8;
      $this.kl_1.strokeStyle = '#f2431b';
      $this.kl_1.lineWidth = $this.ml_1 * 0.07;
      $this.kl_1.beginPath();
      $this.kl_1.arc(sx, sy, $this.ml_1 * (0.36 + pulse * 0.55), 0.0, 6.283185307179586);
      $this.kl_1.stroke();
      $this.kl_1.globalAlpha = alpha;
    }
    runner$disc($this, p, lift, 0.0, 0.36, '#b32a0c');
    runner$disc($this, p, lift, 0.25, 0.33, '#f2431b');
    runner$disc($this, p, lift, 0.42, 0.2, '#b32a0c');
    runner$disc($this, p, lift, 0.62, 0.19, '#ff6a3d');
    var _destruct__k2r9zo_0 = px($this, p.lc_1, p.mc_1, 0.66 + lift);
    var hx = _destruct__k2r9zo_0.vb();
    var hy = _destruct__k2r9zo_0.wb();
    $this.kl_1.fillStyle = 'rgba(255,240,225,0.85)';
    $this.kl_1.beginPath();
    $this.kl_1.arc(hx - $this.ml_1 * 0.06, hy - $this.ml_1 * 0.07, $this.ml_1 * 0.05, 0.0, 6.283185307179586);
    $this.kl_1.fill();
    $this.kl_1.restore();
  }
  function steps($this, route, time) {
    $this.kl_1.fillStyle = '#f2431b';
    var inductionVariable = 1;
    if (inductionVariable <= 7)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = time - i * 0.13;
        if (t < 0)
          break $l$loop;
        // Inline function 'kotlin.let' call
        var it = route.wf(t);
        var _destruct__k2r9zo = px($this, it.lc_1, it.mc_1);
        var x = _destruct__k2r9zo.vb();
        var y = _destruct__k2r9zo.wb();
        $this.kl_1.globalAlpha = 0.42 * (1 - i / 8.0);
        $this.kl_1.beginPath();
        $this.kl_1.arc(x, y, $this.ml_1 * 0.09, 0.0, 6.283185307179586);
        $this.kl_1.fill();
      }
       while (inductionVariable <= 7);
    $this.kl_1.globalAlpha = 1.0;
  }
  function rings($this, read, time) {
    var _iterator__ex2g4s = flatten(read.ff_1).g();
    $l$loop: while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.i();
      var heard = _destruct__k2r9zo.vb();
      var centre = _destruct__k2r9zo.wb();
      var radius = _destruct__k2r9zo.yc();
      var age = time - heard;
      if (age < 0)
        continue $l$loop;
      var _destruct__k2r9zo_0 = px($this, centre.lc_1, centre.mc_1);
      var x = _destruct__k2r9zo_0.vb();
      var y = _destruct__k2r9zo_0.wb();
      // Inline function 'kotlin.math.max' call
      var b = 1 - age / 1.6;
      var fade = Math.max(0.0, b);
      $this.kl_1.strokeStyle = '#ffb27a';
      $this.kl_1.fillStyle = '#ffb27a';
      $this.kl_1.globalAlpha = fade * 0.22;
      $this.kl_1.beginPath();
      $this.kl_1.arc(x, y, $this.ml_1 * radius, 0.0, 6.283185307179586);
      $this.kl_1.fill();
      var inductionVariable = 0;
      if (inductionVariable <= 1)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.math.max' call
          var b_0 = age - k * 0.12;
          // Inline function 'kotlin.math.min' call
          var b_1 = Math.max(0.0, b_0) / 0.3;
          var grow = Math.min(1.0, b_1);
          $this.kl_1.globalAlpha = fade * (1 - k * 0.45);
          $this.kl_1.lineWidth = $this.ml_1 * 0.09;
          $this.kl_1.beginPath();
          $this.kl_1.arc(x, y, $this.ml_1 * radius * grow * (1 - k * 0.4), 0.0, 6.283185307179586);
          $this.kl_1.stroke();
        }
         while (inductionVariable <= 1);
    }
    $this.kl_1.globalAlpha = 1.0;
  }
  function marker($this, call, colour, clock) {
    var _destruct__k2r9zo = px($this, call.eh_1.lc_1, call.eh_1.mc_1);
    var x = _destruct__k2r9zo.vb();
    var y = _destruct__k2r9zo.wb();
    $this.kl_1.strokeStyle = colour;
    $this.kl_1.fillStyle = colour;
    $this.kl_1.lineWidth = $this.ml_1 * 0.1;
    $this.kl_1.globalAlpha = 0.25;
    $this.kl_1.beginPath();
    var tmp = $this.ml_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = clock * 5;
    var tmp$ret$0 = Math.sin(x_0);
    $this.kl_1.arc(x, y, tmp * (0.62 + 0.05 * tmp$ret$0), 0.0, 6.283185307179586);
    $this.kl_1.fill();
    $this.kl_1.globalAlpha = 1.0;
    $this.kl_1.beginPath();
    $this.kl_1.arc(x, y, $this.ml_1 * 0.5, 0.0, 6.283185307179586);
    $this.kl_1.stroke();
    $this.kl_1.beginPath();
    $this.kl_1.arc(x, y, $this.ml_1 * 0.13, 0.0, 6.283185307179586);
    $this.kl_1.fill();
  }
  function crosshair($this, at, colour) {
    var _destruct__k2r9zo = px($this, at.lc_1, at.mc_1);
    var x = _destruct__k2r9zo.vb();
    var y = _destruct__k2r9zo.wb();
    $this.kl_1.strokeStyle = colour;
    $this.kl_1.lineWidth = $this.ml_1 * 0.07;
    $this.kl_1.beginPath();
    var _iterator__ex2g4s = listOf_0([to(1, 0), to(-1, 0), to(0, 1), to(0, -1)]).g();
    while (_iterator__ex2g4s.h()) {
      var _destruct__k2r9zo_0 = _iterator__ex2g4s.i();
      var dx = _destruct__k2r9zo_0.vb();
      var dy = _destruct__k2r9zo_0.wb();
      $this.kl_1.moveTo(x + dx * $this.ml_1 * 0.25, y + dy * $this.ml_1 * 0.25);
      $this.kl_1.lineTo(x + dx * $this.ml_1 * 0.7, y + dy * $this.ml_1 * 0.7);
    }
    $this.kl_1.stroke();
  }
  function fuse($this, left, colour) {
    var inset = -$this.ml_1 * 0.28;
    var s = _get_view__dfbfwm($this).zl_1 - inset * 2;
    var x = _get_view__dfbfwm($this).xl_1 + inset;
    var y = _get_view__dfbfwm($this).yl_1 + inset;
    var path = listOf_0([to(x + s / 2, y), to(x + s, y), to(x + s, y + s), to(x, y + s), to(x, y), to(x + s / 2, y)]);
    var remaining = s * 4 * left;
    $this.kl_1.strokeStyle = colour;
    $this.kl_1.lineWidth = $this.ml_1 * 0.16;
    $this.kl_1.lineJoin = 'round';
    $this.kl_1.lineCap = 'round';
    $this.kl_1.beginPath();
    $this.kl_1.moveTo(path.n(0).tb_1, path.n(0).ub_1);
    var inductionVariable = 1;
    var last = path.j();
    if (inductionVariable < last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _destruct__k2r9zo = path.n(i - 1 | 0);
        var ax = _destruct__k2r9zo.vb();
        var ay = _destruct__k2r9zo.wb();
        var _destruct__k2r9zo_0 = path.n(i);
        var bx = _destruct__k2r9zo_0.vb();
        var by = _destruct__k2r9zo_0.wb();
        // Inline function 'kotlin.math.abs' call
        var x_0 = bx - ax;
        var tmp = Math.abs(x_0);
        // Inline function 'kotlin.math.abs' call
        var x_1 = by - ay;
        var length = tmp + Math.abs(x_1);
        // Inline function 'kotlin.math.min' call
        var b = remaining / length;
        var k = Math.min(1.0, b);
        $this.kl_1.lineTo(ax + (bx - ax) * k, ay + (by - ay) * k);
        remaining = remaining - length;
      }
       while (remaining > 0 && inductionVariable < last);
    $this.kl_1.stroke();
  }
  function trails($this, read, time) {
    // Inline function 'kotlin.math.max' call
    var b = (time - 0.15) / 0.7;
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(0.0, b);
    var k = Math.min(1.0, b_0);
    $this.kl_1.strokeStyle = '#f2431b';
    $this.kl_1.lineWidth = $this.ml_1 * 0.13;
    $this.kl_1.lineCap = 'round';
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = [$this.ml_1 * 0.02, $this.ml_1 * 0.3];
    $this.kl_1.setLineDash(tmp$ret$2);
    var _iterator__ex2g4s = read.ef_1.g();
    while (_iterator__ex2g4s.h()) {
      var route = _iterator__ex2g4s.i();
      $this.kl_1.beginPath();
      var inductionVariable = 0;
      if (inductionVariable <= 40)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.let' call
          var it = route.wf(read.cf_1.of_1 + read.cf_1.pf_1 * k * i / 40.0);
          var _destruct__k2r9zo = px($this, it.lc_1, it.mc_1);
          var x = _destruct__k2r9zo.vb();
          var y = _destruct__k2r9zo.wb();
          if (i === 0) {
            $this.kl_1.moveTo(x, y);
          } else {
            $this.kl_1.lineTo(x, y);
          }
        }
         while (inductionVariable <= 40);
      $this.kl_1.stroke();
    }
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$7 = [];
    $this.kl_1.setLineDash(tmp$ret$7);
  }
  function verdict($this, result, colour, time) {
    // Inline function 'kotlin.math.max' call
    var b = (time - 0.55) / 0.35;
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.max(0.0, b);
    var k = Math.min(1.0, b_0);
    var _iterator__ex2g4s = result.hg_1.g();
    $l$loop_0: while (_iterator__ex2g4s.h()) {
      var r = _iterator__ex2g4s.i();
      var tmp0_elvis_lhs = r.ji_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var call = tmp;
      var _destruct__k2r9zo = px($this, call.eh_1.lc_1, call.eh_1.mc_1);
      var x = _destruct__k2r9zo.vb();
      var y = _destruct__k2r9zo.wb();
      var _destruct__k2r9zo_0 = px($this, r.ki_1.lc_1, r.ki_1.mc_1);
      var ax = _destruct__k2r9zo_0.vb();
      var ay = _destruct__k2r9zo_0.wb();
      $this.kl_1.strokeStyle = colour;
      $this.kl_1.lineWidth = $this.ml_1 * 0.1;
      $this.kl_1.beginPath();
      $this.kl_1.arc(x, y, $this.ml_1 * 0.5, 0.0, 6.283185307179586);
      $this.kl_1.stroke();
      if (k <= 0)
        continue $l$loop_0;
      if (!r.ni()) {
        $this.kl_1.strokeStyle = '#17131f';
        $this.kl_1.lineWidth = $this.ml_1 * 0.08;
        $this.kl_1.beginPath();
        $this.kl_1.moveTo(x, y);
        $this.kl_1.lineTo(x + (ax - x) * k, y + (ay - y) * k);
        $this.kl_1.stroke();
      }
      $this.kl_1.globalAlpha = k;
      var tmp_0;
      if (r.ni()) {
        tmp_0 = 'DEAD ON';
      } else {
        var tmp1_elvis_lhs = r.li_1;
        tmp_0 = oneDecimal(tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs) + ' STEPS';
      }
      tag($this, tmp_0, x, y - $this.ml_1 * 1.05, colour);
      $this.kl_1.globalAlpha = 1.0;
    }
  }
  function tag($this, text, x, y, colour) {
    $this.kl_1.font = '800 ' + numberToInt($this.ml_1 * 0.52) + 'px Archivo, sans-serif';
    $this.kl_1.textAlign = 'center';
    $this.kl_1.textBaseline = 'middle';
    var w = $this.kl_1.measureText(text).width + $this.ml_1 * 0.5;
    var h = $this.ml_1 * 0.86;
    var cx = coerceIn(x, _get_view__dfbfwm($this).xl_1 + w / 2, _get_view__dfbfwm($this).xl_1 + _get_view__dfbfwm($this).zl_1 - w / 2);
    // Inline function 'kotlin.math.max' call
    var a = _get_view__dfbfwm($this).yl_1 + h / 2;
    var cy = Math.max(a, y);
    $this.kl_1.fillStyle = '#17131f';
    $this.kl_1.beginPath();
    $this.kl_1.roundRect(cx - w / 2, cy - h / 2, w, h, $this.ml_1 * 0.14);
    $this.kl_1.fill();
    $this.kl_1.fillStyle = colour === get_SEAT_COLOURS().n(0) ? '#8ecbff' : colour;
    $this.kl_1.fillText(text, cx, cy + $this.ml_1 * 0.03);
  }
  function Companion_23() {
    this.hm_1 = 15.0;
    this.im_1 = 0.1;
    this.jm_1 = 6.283185307179586;
  }
  var Companion_instance_23;
  function Companion_getInstance_23() {
    return Companion_instance_23;
  }
  function sam$kotlin_Comparator$0_4(function_0) {
    this.km_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_4).r7 = function (a, b) {
    return this.km_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
    return this.r7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).a2 = function () {
    return this.km_1;
  };
  protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function Stage$blocks$lambda(this$0) {
    return function (a, b) {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      var tmp = (new Vec(b.tc_1 + b.vc_1 / 2.0, b.uc_1 + b.wc_1 / 2.0)).pc(this$0.ol_1);
      var tmp$ret$2 = (new Vec(a.tc_1 + a.vc_1 / 2.0, a.uc_1 + a.wc_1 / 2.0)).pc(this$0.ol_1);
      return compareValues(tmp, tmp$ret$2);
    };
  }
  function block$side(this$0, $light, z, tone, ax, ay, bx, by) {
    this$0.kl_1.fillStyle = tone.wf($light);
    this$0.kl_1.beginPath();
    polygon(this$0, [px(this$0, ax, ay), px(this$0, bx, by), px(this$0, bx, by, z), px(this$0, ax, ay, z)]);
    this$0.kl_1.fill();
  }
  function roof$slab(this$0, x0, y0, x1, y1, top, colour) {
    var _destruct__k2r9zo = px(this$0, x0, y0, top);
    var ax = _destruct__k2r9zo.vb();
    var ay = _destruct__k2r9zo.wb();
    var _destruct__k2r9zo_0 = px(this$0, x1, y1, top);
    var bx = _destruct__k2r9zo_0.vb();
    var by = _destruct__k2r9zo_0.wb();
    this$0.kl_1.fillStyle = colour;
    this$0.kl_1.beginPath();
    // Inline function 'kotlin.math.min' call
    var tmp = Math.min(ax, bx);
    // Inline function 'kotlin.math.abs' call
    var x = bx - ax;
    var tmp$ret$1 = Math.abs(x);
    this$0.kl_1.roundRect(tmp, ay, tmp$ret$1, by - ay, this$0.ml_1 * 0.05);
    this$0.kl_1.fill();
  }
  function roof$disc(this$0, x, y, r, top, colour) {
    var _destruct__k2r9zo = px(this$0, x, y, top);
    var cx = _destruct__k2r9zo.vb();
    var cy = _destruct__k2r9zo.wb();
    this$0.kl_1.fillStyle = colour;
    this$0.kl_1.beginPath();
    this$0.kl_1.arc(cx, cy, this$0.ml_1 * r, 0.0, 6.283185307179586);
    this$0.kl_1.fill();
  }
  function runner$disc(this$0, p, lift, z, r, colour) {
    var _destruct__k2r9zo = px(this$0, p.lc_1, p.mc_1, z + lift);
    var x = _destruct__k2r9zo.vb();
    var y = _destruct__k2r9zo.wb();
    this$0.kl_1.fillStyle = colour;
    this$0.kl_1.beginPath();
    this$0.kl_1.arc(x, y, this$0.ml_1 * r, 0.0, 6.283185307179586);
    this$0.kl_1.fill();
  }
  function Stage(g) {
    this.kl_1 = g;
    this.ml_1 = 1.0;
    this.nl_1 = 6.5;
    this.ol_1 = new Vec(6.5, 6.5);
  }
  protoOf(Stage).pl = function (view, match, seat, light, clock, cursor, calm) {
    this.ll_1 = view;
    var read = match.sg();
    this.ml_1 = view.zl_1 / read.df_1.dd_1;
    this.nl_1 = read.df_1.dd_1 / 2.0;
    var sway = calm ? 0.0 : 0.5;
    var tmp = this;
    var tmp_0 = this.nl_1;
    // Inline function 'kotlin.math.sin' call
    var x = clock * 0.31;
    var tmp_1 = tmp_0 + Math.sin(x) * sway;
    var tmp_2 = this.nl_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = clock * 0.23 + 1;
    var tmp$ret$1 = Math.sin(x_0);
    tmp.ol_1 = new Vec(tmp_1, tmp_2 + tmp$ret$1 * sway);
    this.kl_1.save();
    ground(this, read.df_1, light);
    switch (match.pg_1.r1_1) {
      case 0:
        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s = read.ef_1.g();
        while (_iterator__ex2g4s.h()) {
          var element = _iterator__ex2g4s.i();
          runner(this, element, 0.0, 1.0, clock, true);
        }

        break;
      case 1:
        // Inline function 'kotlin.collections.forEach' call

        var _iterator__ex2g4s_0 = read.ef_1.g();
        while (_iterator__ex2g4s_0.h()) {
          var element_0 = _iterator__ex2g4s_0.i();
          steps(this, element_0, match.ah());
          runner(this, element_0, match.ah(), 1.0, clock);
        }

        break;
      case 2:
        if (light > 0.02) {
          // Inline function 'kotlin.collections.forEach' call
          var _iterator__ex2g4s_1 = read.ef_1.g();
          while (_iterator__ex2g4s_1.h()) {
            var element_1 = _iterator__ex2g4s_1.i();
            runner(this, element_1, read.cf_1.of_1, light, clock);
          }
        }

        break;
      default:
        trails(this, read, match.qg_1);
        break;
    }
    blocks(this, read.df_1, light);
    var calls = match.ng_1.n(seat).jg_1;
    if (match.pg_1.equals(Phase_DARK_getInstance())) {
      rings(this, read, match.ah());
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_2 = calls.g();
      while (_iterator__ex2g4s_2.h()) {
        var element_2 = _iterator__ex2g4s_2.i();
        marker(this, element_2, get_SEAT_COLOURS().n(seat), clock);
      }
      if (!(cursor == null)) {
        crosshair(this, cursor, get_SEAT_COLOURS().n(seat));
      }
      fuse(this, match.bh(), get_SEAT_COLOURS().n(seat));
    }
    if (match.pg_1.equals(Phase_REVEAL_getInstance()) || match.pg_1.equals(Phase_DONE_getInstance())) {
      var t = match.pg_1.equals(Phase_DONE_getInstance()) ? 9.0 : match.qg_1;
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_3 = read.ef_1.g();
      while (_iterator__ex2g4s_3.h()) {
        var element_3 = _iterator__ex2g4s_3.i();
        var tmp_3 = read.cf_1.tf();
        // Inline function 'kotlin.math.min' call
        var b = t / 0.25;
        var tmp$ret$12 = Math.min(1.0, b);
        runner(this, element_3, tmp_3, tmp$ret$12, clock, true);
      }
      var tmp1_safe_receiver = lastOrNull(match.ng_1.n(seat).kg_1);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        verdict(this, tmp1_safe_receiver, get_SEAT_COLOURS().n(seat), t);
      }
    }
    this.kl_1.restore();
  };
  function oneDecimal(v) {
    _init_properties_Stage_kt__8urlv8();
    var tenths = numberToInt(v * 10 + 0.5);
    return '' + (tenths / 10 | 0) + '.' + (tenths % 10 | 0);
  }
  var properties_initialized_Stage_kt_rn3lym;
  function _init_properties_Stage_kt__8urlv8() {
    if (!properties_initialized_Stage_kt_rn3lym) {
      properties_initialized_Stage_kt_rn3lym = true;
      FLOOR = new Tone(new Triple(38, 34, 52), new Triple(233, 222, 201));
      FLOOR_EDGE = new Tone(new Triple(28, 25, 40), new Triple(196, 180, 156));
      SLAB = new Tone(new Triple(14, 12, 20), new Triple(120, 101, 84));
      TOP = new Tone(new Triple(68, 62, 90), new Triple(253, 249, 240));
      SIDE_LIT = new Tone(new Triple(28, 25, 39), new Triple(214, 201, 180));
      SIDE_SHADE = new Tone(new Triple(20, 17, 29), new Triple(160, 143, 124));
      DOTS = new Tone(new Triple(112, 103, 140), new Triple(190, 174, 150));
      RECESS = new Tone(new Triple(57, 51, 76), new Triple(240, 231, 213));
      LEAF_SHADE = new Tone(new Triple(30, 28, 40), new Triple(178, 176, 140));
      LEAF = new Tone(new Triple(50, 58, 72), new Triple(122, 150, 104));
      LEAF_TOP = new Tone(new Triple(62, 72, 86), new Triple(160, 184, 134));
      WATER = new Tone(new Triple(34, 44, 70), new Triple(126, 178, 196));
      WATER_TOP = new Tone(new Triple(44, 58, 90), new Triple(168, 208, 220));
      GLASS = new Tone(new Triple(38, 34, 52), new Triple(196, 208, 208));
      LAMP = new Tone(new Triple(112, 88, 74), new Triple(210, 220, 218));
      SEAT_COLOURS = listOf_0(['#2f9bff', '#ffc928']);
    }
  }
  //region block: post-declaration
  protoOf(InternalHashMap).f4 = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  CompletedContinuation_instance = new CompletedContinuation();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  Companion_instance_7 = new Companion_7();
  EmptyIterator_instance = new EmptyIterator();
  NaturalOrderComparator_instance = new NaturalOrderComparator();
  Key_instance = new Key();
  Companion_instance_10 = new Companion_10();
  State_instance = new State();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Companion_instance_11 = new Companion_11();
  Companion_instance_14 = new Companion_14();
  Companion_instance_15 = new Companion_15();
  Companion_instance_16 = new Companion_16();
  Bots_instance = new Bots();
  Companion_instance_19 = new Companion_19();
  ReadFactory_instance = new ReadFactory();
  Companion_instance_20 = new Companion_20();
  Companion_instance_22 = new Companion_22();
  Companion_instance_23 = new Companion_23();
  //endregion
  mainWrapper();
  return _;
}(typeof globalThis['last-seen'] === 'undefined' ? {} : globalThis['last-seen']);
